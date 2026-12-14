package app

import (
	"crypto/subtle"
	"database/sql"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/mail"
	"net/url"
	"strconv"
	"strings"
	"time"

	"github.com/TokenNotIncluded/donate.lmm.best/internal/chain"
	"github.com/TokenNotIncluded/donate.lmm.best/internal/notify"
	"github.com/TokenNotIncluded/donate.lmm.best/internal/payments"
)

type Donation struct {
	ID             string `json:"id"`
	StatusToken    string `json:"-"`
	AmountMinor    int64  `json:"amount_minor"`
	Currency       string `json:"currency"`
	MethodID       string `json:"method_id"`
	MethodType     string `json:"method_type"`
	MethodName     string `json:"method_name"`
	Name           string `json:"name"`
	Email          string `json:"email"`
	Message        string `json:"message"`
	Public         bool   `json:"public"`
	Status         string `json:"status"`
	Source         string `json:"source"`
	ProviderRef    string `json:"-"`
	Reference      string `json:"reference"`
	CreatedAt      string `json:"created_at"`
	PaidAt         string `json:"paid_at"`
	CheckoutURL    string `json:"-"`
	CheckoutKey    string `json:"-"`
	CheckoutDigest string `json:"-"`
	DonorUserID    string `json:"donor_user_id,omitempty"`
	ExpiresAt      string `json:"expires_at"`
	ProjectID      string `json:"project_id"`
	ProjectName    string `json:"project_name"`
	TierID         string `json:"tier_id,omitempty"`
	PublicThanks   bool   `json:"public_thanks"`
}

const donationStorageColumns = "id,status_token,amount_minor,currency,method_id,method_type,method_name,name,email,message,public,status,source,provider_ref,reference,created_at,paid_at,checkout_url,checkout_key,checkout_digest,donor_user_id,expires_at,project_id,public_thanks,tier_id"
const donationColumns = donationStorageColumns + ",coalesce((SELECT name FROM projects WHERE projects.id=donations.project_id),'')"

type scanner interface{ Scan(...any) error }

func scanDonation(s scanner) (Donation, error) {
	var d Donation
	e := s.Scan(&d.ID, &d.StatusToken, &d.AmountMinor, &d.Currency, &d.MethodID, &d.MethodType, &d.MethodName, &d.Name, &d.Email, &d.Message, &d.Public, &d.Status, &d.Source, &d.ProviderRef, &d.Reference, &d.CreatedAt, &d.PaidAt, &d.CheckoutURL, &d.CheckoutKey, &d.CheckoutDigest, &d.DonorUserID, &d.ExpiresAt, &d.ProjectID, &d.PublicThanks, &d.TierID, &d.ProjectName)
	return d, e
}
func (a *App) donation(id string) (Donation, error) {
	return scanDonation(a.DB.QueryRow("SELECT "+donationColumns+" FROM donations WHERE id=?", id))
}
func insertDonation(tx *sql.Tx, d Donation) error {
	args := []any{d.ID, d.StatusToken, d.AmountMinor, d.Currency, d.MethodID, d.MethodType, d.MethodName, d.Name, d.Email, d.Message, d.Public, d.Status, d.Source, d.ProviderRef, d.Reference, d.CreatedAt, d.PaidAt, d.CheckoutURL, d.CheckoutKey, d.CheckoutDigest, d.DonorUserID, d.ExpiresAt, d.ProjectID, d.PublicThanks, d.TierID}
	_, e := tx.Exec("INSERT INTO donations("+donationStorageColumns+") VALUES("+strings.TrimSuffix(strings.Repeat("?,", len(args)), ",")+")", args...)
	return e
}
func methodByID(s Settings, id string) (payments.Method, bool) {
	for _, m := range s.Methods {
		if m.ID == id {
			return m, true
		}
	}
	return payments.Method{}, false
}

type donationInput struct {
	CryptoNetwork string      `json:"crypto_network,omitempty"`
	CryptoAsset   string      `json:"crypto_asset,omitempty"`
	AmountMinor   int64       `json:"amount_minor"`
	Currency      string      `json:"currency"`
	MethodID      string      `json:"method_id"`
	MethodName    string      `json:"method_name"`
	Name          string      `json:"name"`
	Email         string      `json:"email"`
	Message       string      `json:"message"`
	Public        bool        `json:"public"`
	AcceptedTerms bool        `json:"accepted_terms"`
	PaidAt        string      `json:"paid_at"`
	Reference     string      `json:"reference"`
	ProjectID     string      `json:"project_id,omitempty"`
	TierID        string      `json:"tier_id,omitempty"`
	PublicThanks  consentFlag `json:"public_thanks,omitempty"`
}

// An explicit consent must be a JSON boolean. Null, numbers and strings are
// rejected instead of silently granting or guessing permission.
type consentFlag bool

func (c *consentFlag) UnmarshalJSON(raw []byte) error {
	switch string(raw) {
	case "true":
		*c = true
	case "false":
		*c = false
	default:
		return errors.New("公开致谢许可需为布尔值")
	}
	return nil
}

func validateDonation(in donationInput, s Settings) error {
	factor, ok := supportedCurrencies[in.Currency]
	if !ok || !contains(s.Site.Currencies, in.Currency) {
		return errors.New("此币种暂不支持")
	}
	if in.AmountMinor < 1 || in.AmountMinor > 1000000*factor {
		return errors.New("金额应大于零且不能超过 1000000")
	}
	if len(in.Name) > 120 || len(in.Email) > 254 || len(in.Message) > 2000 || len(in.Reference) > 500 {
		return errors.New("名字、邮箱或留言过长")
	}
	if in.Email != "" {
		addr, e := mail.ParseAddress(in.Email)
		if e != nil || addr.Address != in.Email {
			return errors.New("请填写有效邮箱")
		}
	}
	return nil
}
func (a *App) createDonation(w http.ResponseWriter, r *http.Request) {
	if !a.originOK(r) {
		fail(w, 403, "请求来源无效")
		return
	}
	if !a.rateLimit(r) {
		fail(w, 429, "请求过于频繁，请稍后再试")
		return
	}
	donorUserID, e := a.checkoutDonor(r)
	if e != nil {
		fail(w, http.StatusForbidden, "捐赠账号会话或请求验证无效，请重新登录")
		return
	}
	var in donationInput
	if e := decode(w, r, &in); e != nil {
		fail(w, 400, e.Error())
		return
	}
	if !in.AcceptedTerms {
		fail(w, 400, "请先阅读并同意用户协议与隐私政策")
		return
	}
	key := r.Header.Get("Idempotency-Key")
	if key != "" && (!validID(key) || len(key) < 20) {
		fail(w, 400, "Idempotency-Key 必须为 20 到 80 位唯一标识")
		return
	}
	lockKey := key
	if lockKey == "" {
		lockKey = randomToken()
	}
	unlock := a.lockCheckout(lockKey)
	defer unlock()
	a.checkoutMu.Lock()
	settingsLocked := true
	defer func() {
		if settingsLocked {
			a.checkoutMu.Unlock()
		}
	}()
	s, e := a.settings()
	if e != nil {
		internalError(w)
		return
	}
	if in.TierID != "" {
		tier, ok := humanTierByID(in.TierID)
		if !ok || in.ProjectID != "" {
			fail(w, http.StatusBadRequest, "支持档位无效或与筹款项目冲突")
			return
		}
		if !tier.available(s) {
			fail(w, http.StatusForbidden, "暂未开放档位付款")
			return
		}
		// Normalize before validation, idempotency, storage and provider checkout.
		in.AmountMinor, in.Currency = tier.AmountMinor, tier.Currency
		in.Public, in.PublicThanks = false, false
	}
	if !s.Site.CollectName {
		in.Name = ""
	}
	if !s.Site.CollectEmail {
		in.Email = ""
	}
	if !s.Site.CollectMessage {
		in.Message = ""
	}
	if e = validateDonation(in, s); e != nil {
		fail(w, 400, e.Error())
		return
	}
	m, ok := methodByID(s, in.MethodID)
	if !ok || !m.Enabled {
		fail(w, 400, "请选择可用的支付方式")
		return
	}
	var cryptoQuote chain.Quote
	if m.Type == "crypto" {
		if in.Currency != "USD" {
			fail(w, 400, "链上稳定币收款按 USD 计价")
			return
		}
	}
	raw, _ := json.Marshal(in)
	requestDigest := digest(string(raw))
	if donorUserID != "" {
		requestDigest = digest(string(raw) + "\n" + "donor:" + donorUserID)
	}
	var d Donation
	if key != "" {
		d, e = scanDonation(a.DB.QueryRow("SELECT "+donationColumns+" FROM donations WHERE checkout_key=?", key))
		if e != nil && e != sql.ErrNoRows {
			internalError(w)
			return
		}
		if e == nil {
			if d.DonorUserID != donorUserID || d.CheckoutDigest != requestDigest {
				fail(w, 409, "同一个操作标识不能用于不同的捐赠")
				return
			}
			if e = a.expireDonation(r.Context(), d.ID, time.Now()); e != nil {
				internalError(w)
				return
			}
			if d, e = a.donation(d.ID); e != nil {
				internalError(w)
				return
			}
			if d.Status != "pending" || d.CheckoutURL != "" || m.Type == "custom" || m.Type == "crypto" {
				a.checkoutResponse(w, d, m)
				return
			}
		}
	}
	if d.ID == "" {
		if m.Type == "crypto" {
			cryptoQuote, e = s.Crypto.Quote(in.CryptoNetwork, in.CryptoAsset, in.AmountMinor)
			if e != nil {
				fail(w, 400, e.Error())
				return
			}
		}
		projectName, projectErr := validateDonationProject(r.Context(), a.DB, in.ProjectID, in.Currency)
		if projectErr != nil {
			fail(w, http.StatusBadRequest, projectErr.Error())
			return
		}
		now := time.Now().UTC()
		d = Donation{ID: randomToken(), StatusToken: randomToken(), AmountMinor: in.AmountMinor, Currency: in.Currency, MethodID: m.ID, MethodType: m.Type, MethodName: m.Name, Name: strings.TrimSpace(in.Name), Email: in.Email, Message: strings.TrimSpace(in.Message), Public: in.Public, Status: "pending", Source: "checkout", CreatedAt: now.Format(time.RFC3339Nano), CheckoutKey: key, CheckoutDigest: requestDigest, DonorUserID: donorUserID, ProjectID: in.ProjectID, ProjectName: projectName, TierID: in.TierID, PublicThanks: bool(in.PublicThanks)}
		if m.Type != "custom" {
			d.ExpiresAt = now.Add(hostedCheckoutLifetime).Format(time.RFC3339Nano)
		}
		if m.Type == "crypto" {
			d.ExpiresAt = now.Add(time.Duration(s.Crypto.LifetimeMinutes) * time.Minute).Format(time.RFC3339Nano)
		}
		if err := payments.ValidateCheckout(m, a.checkoutRequest(d, m)); err != nil {
			fail(w, 400, payments.SafeError(err))
			return
		}
		tx, err := a.DB.BeginTx(r.Context(), nil)
		if err != nil {
			internalError(w)
			return
		}
		if _, err = tx.ExecContext(r.Context(), "UPDATE projects SET updated_at=updated_at WHERE id=?", d.ProjectID); err != nil {
			tx.Rollback()
			internalError(w)
			return
		}
		if d.ProjectName, err = validateDonationProject(r.Context(), tx, d.ProjectID, d.Currency); err != nil {
			tx.Rollback()
			fail(w, http.StatusBadRequest, err.Error())
			return
		}
		if err = insertDonation(tx, d); err != nil {
			tx.Rollback()
			internalError(w)
			return
		}
		if m.Type == "crypto" {
			if err = a.createCrypto(tx, d, cryptoQuote); err != nil {
				tx.Rollback()
				internalError(w)
				return
			}
		}
		if err = tx.Commit(); err != nil {
			internalError(w)
			return
		}
	}
	if m.Type == "custom" || m.Type == "crypto" {
		if m.Type == "crypto" {
			a.wakeCrypto()
		}
		a.checkoutResponse(w, d, m)
		return
	}
	a.checkoutMu.Unlock()
	settingsLocked = false
	created, parseErr := time.Parse(time.RFC3339Nano, d.CreatedAt)
	// PayPal's shortest documented request-key retention is six hours. An
	// uncertain checkout must never silently become a second charge later.
	if parseErr != nil || time.Since(created) >= 5*time.Hour {
		fail(w, 409, "此结账请求已超出安全重试期限。请先核对支付平台，再发起新的捐赠。")
		return
	}
	result, e := a.Payments.Checkout(r.Context(), m, a.checkoutRequest(d, m))
	if e != nil {
		// A definite Stripe expiry-parameter rejection cannot create a session.
		// Keep ambiguous failures retryable with the original key and parameters,
		// and never overwrite a payment confirmed while the provider was replying.
		if m.Type == "stripe" && errors.Is(e, payments.ErrCheckoutExpired) {
			if _, err := a.DB.Exec("UPDATE donations SET status='expired' WHERE id=? AND status='pending' AND provider_ref='' AND checkout_url=''", d.ID); err != nil {
				internalError(w)
				return
			}
		}
		if current, readErr := a.donation(d.ID); readErr == nil {
			d = current
		}
		if d.Status != "pending" {
			a.checkoutResponse(w, d, m)
			return
		}
		respond(w, 502, map[string]any{"error": payments.SafeError(e), "id": d.ID, "status": d.Status, "status_token": d.StatusToken, "expires_at": d.ExpiresAt, "can_cancel": true, "project_id": d.ProjectID, "project_name": d.ProjectName, "public_thanks": d.PublicThanks})
		return
	}
	// A cancel, expiry, or verified payment can finish while the provider call
	// runs. Keep its session reference without reopening a terminal checkout.
	if _, e = a.DB.Exec("UPDATE donations SET provider_ref=CASE WHEN provider_ref='' THEN ? ELSE provider_ref END,checkout_url=CASE WHEN status='pending' THEN ? ELSE checkout_url END WHERE id=?", result.Reference, result.URL, d.ID); e != nil {
		internalError(w)
		return
	}
	if e = a.expireDonation(r.Context(), d.ID, time.Now()); e != nil {
		internalError(w)
		return
	}
	if d, e = a.donation(d.ID); e != nil {
		internalError(w)
		return
	}
	a.checkoutResponse(w, d, m)
}
func (a *App) checkoutRequest(d Donation, m payments.Method) payments.CheckoutRequest {
	returnURL := a.PublicURL + "/?donation=" + url.QueryEscape(d.ID) + "&status_token=" + url.QueryEscape(d.StatusToken)
	if m.Type == "paypal" {
		returnURL = a.PublicURL + "/api/paypal/return?donation=" + url.QueryEscape(d.ID) + "&status_token=" + url.QueryEscape(d.StatusToken)
	}
	cancelURL := a.PublicURL + "/?donation=" + url.QueryEscape(d.ID) + "&status_token=" + url.QueryEscape(d.StatusToken) + "&cancelled=1"
	if d.ProjectID != "" {
		if m.Type != "paypal" {
			returnURL += "&project=" + url.QueryEscape(d.ProjectID)
		}
		cancelURL += "&project=" + url.QueryEscape(d.ProjectID)
	}
	return payments.CheckoutRequest{ID: d.ID, AmountMinor: d.AmountMinor, Currency: d.Currency, Name: d.Name, Email: d.Email, ReturnURL: returnURL, CancelURL: cancelURL, WebhookURL: a.PublicURL + "/api/webhooks/" + m.Type + "?method_id=" + url.QueryEscape(m.ID), ExpiresAt: d.ExpiresAt}
}
func (a *App) checkoutResponse(w http.ResponseWriter, d Donation, m payments.Method) {
	checkoutURL := d.CheckoutURL
	if m.Type == "custom" {
		checkoutURL = m.CheckoutURL
	}
	response := map[string]any{"id": d.ID, "status": d.Status, "status_token": d.StatusToken, "expires_at": d.ExpiresAt, "can_cancel": d.Status == "pending" && d.Source == "checkout", "project_id": d.ProjectID, "project_name": d.ProjectName, "public_thanks": d.PublicThanks}
	if d.TierID != "" {
		response["tier_id"], response["amount_minor"], response["currency"] = d.TierID, d.AmountMinor, d.Currency
	}
	if m.Type == "crypto" {
		view, e := a.cryptoView(d.ID)
		if e != nil {
			internalError(w)
			return
		}
		response["crypto"] = view
		response["amount_minor"] = d.AmountMinor
		response["currency"] = d.Currency
		response["can_cancel"] = false
	}
	if d.Status == "pending" {
		response["checkout_url"], response["qr_url"], response["instructions"] = checkoutURL, m.QRURL, m.Description
	}
	respond(w, 200, response)
}
func (a *App) donationStatus(w http.ResponseWriter, r *http.Request) {
	d, e := a.donation(r.PathValue("id"))
	if e != nil || subtle.ConstantTimeCompare([]byte(r.URL.Query().Get("token")), []byte(d.StatusToken)) != 1 {
		fail(w, 404, "记录不存在或访问令牌无效")
		return
	}
	if e = a.expireDonation(r.Context(), d.ID, time.Now()); e != nil {
		internalError(w)
		return
	}
	if d, e = a.donation(d.ID); e != nil {
		internalError(w)
		return
	}
	response := receiptStatus(d)
	if d.TierID != "" {
		response["tier_id"] = d.TierID
		if d.Status == "confirmed" {
			tier, _ := humanTierByID(d.TierID)
			response["tier_name"] = tier.Name
			if s, err := a.settings(); err == nil {
				response["contact_url"] = humanContact(s.Site, tier.Name)
			}
		}
	}
	if d.MethodType == "crypto" && d.Source == "checkout" {
		view, e := a.cryptoView(d.ID)
		if e != nil {
			internalError(w)
			return
		}
		response["crypto"] = view
		response["can_cancel"] = false
	}
	if d.Status == "pending" {
		response["checkout_url"] = d.CheckoutURL
		if s, err := a.settings(); err == nil {
			if m, ok := methodByID(s, d.MethodID); ok && m.Type == "custom" {
				response["checkout_url"] = m.CheckoutURL
				response["qr_url"] = m.QRURL
				response["instructions"] = m.Description
			}
		}
	}
	respond(w, 200, response)
}
func (a *App) queueEvent(tx *sql.Tx, d Donation, eventType string, s Settings) error {
	// This is the sole event payload; configuration/credentials never enter notifications.
	event := notify.Event{ID: eventType + "_" + d.ID, Type: eventType, CreatedAt: time.Now().UTC().Format(time.RFC3339Nano), Donation: map[string]any{"id": d.ID, "amount_minor": d.AmountMinor, "currency": d.Currency, "method_id": d.MethodID, "method_name": d.MethodName, "name": d.Name, "email": d.Email, "message": d.Message, "paid_at": d.PaidAt, "source": d.Source, "project_id": d.ProjectID, "project_name": d.ProjectName, "public_thanks": d.PublicThanks}}
	if d.DonorUserID != "" {
		event.Donation.(map[string]any)["donor_user_id"] = d.DonorUserID
	}
	return a.Notify.Queue(tx, event, notify.Config{Webhook: s.Webhook, SMTP: s.SMTP})
}
func (a *App) settle(r *http.Request, provider string, c payments.Confirmation, s Settings) error {
	if c.EventID == "" || c.Reference == "" || (!c.Paid && !c.Refunded) {
		return errors.New("无可确认的支付事件")
	}
	tx, e := a.DB.BeginTx(r.Context(), nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	var already int
	e = tx.QueryRow("SELECT count(*) FROM provider_events WHERE provider=? AND event_id=?", provider, c.EventID).Scan(&already)
	if e != nil {
		return e
	}
	if already > 0 {
		return nil
	}
	var d Donation
	if c.DonationID != "" {
		d, e = scanDonation(tx.QueryRow("SELECT "+donationColumns+" FROM donations WHERE id=?", c.DonationID))
	} else {
		d, e = scanDonation(tx.QueryRow("SELECT "+donationColumns+" FROM donations WHERE method_type=? AND provider_ref=?", provider, c.Reference))
	}
	if e != nil {
		return e
	}
	if d.MethodType != provider || d.Source != "checkout" || d.AmountMinor != c.AmountMinor || d.Currency != strings.ToUpper(c.Currency) {
		return errors.New("支付金额、币种或方式与订单不符")
	}
	if d.ProviderRef != "" && d.ProviderRef != c.Reference && !(provider == "waffo" && contains([]string{"pending", "cancelled", "expired"}, d.Status) && c.Paid && !c.Refunded) {
		return errors.New("支付订单标识不符")
	}
	target := "confirmed"
	eventType := "donation.confirmed"
	if c.Refunded {
		target = "refunded"
		eventType = "donation.refunded"
		if d.Status != "confirmed" && d.Status != "refunded" {
			return errors.New("不能退款未确认订单")
		}
	}
	if !c.Refunded && d.Status == "refunded" {
		return errors.New("退款记录不能再次确认")
	}
	if d.Status != target {
		if d.PaidAt == "" {
			d.PaidAt = time.Now().UTC().Format(time.RFC3339Nano)
		}
		_, e = tx.Exec("UPDATE donations SET status=?,paid_at=?,provider_ref=? WHERE id=?", target, d.PaidAt, c.Reference, d.ID)
		if e != nil {
			return e
		}
		d.Status = target
		d.ProviderRef = c.Reference
		if e = a.queueEvent(tx, d, eventType, s); e != nil {
			return e
		}
	}
	_, e = tx.Exec("INSERT INTO provider_events(provider,event_id,donation_id) VALUES(?,?,?)", provider, c.EventID, d.ID)
	if e != nil {
		return e
	}
	return tx.Commit()
}
func (a *App) providerWebhook(w http.ResponseWriter, r *http.Request) {
	s, e := a.settings()
	if e != nil {
		internalError(w)
		return
	}
	provider := r.PathValue("provider")
	m, ok := a.callbackMethod(s, provider, r.URL.Query().Get("method_id"))
	if !ok {
		fail(w, 400, "支付方式配置不明确")
		return
	}
	r.Body = http.MaxBytesReader(w, r.Body, 2*1024*1024)
	body, e := readBody(r)
	if e != nil {
		fail(w, 400, "回调内容过大或无效")
		return
	}
	c, e := a.Payments.VerifyWebhook(r.Context(), m, r.Header, body)
	if e != nil {
		fail(w, 400, "回调签名或内容验证失败")
		return
	}
	if !c.Paid && !c.Refunded {
		respond(w, 200, map[string]bool{"received": true})
		return
	}
	// Require the matched method, not merely the provider type, to own this order.
	if c.DonationID != "" {
		d, err := a.donation(c.DonationID)
		if err != nil || d.MethodID != m.ID {
			fail(w, 400, "回调订单不匹配")
			return
		}
	} else {
		var method string
		if a.DB.QueryRow("SELECT method_id FROM donations WHERE method_type=? AND provider_ref=?", provider, c.Reference).Scan(&method) != nil || method != m.ID {
			fail(w, 400, "回调订单不匹配")
			return
		}
	}
	if e = a.settle(r, provider, c, s); e != nil {
		fail(w, 400, "回调与订单记录不匹配")
		return
	}
	respond(w, 200, map[string]bool{"received": true})
}
func (a *App) callbackMethod(s Settings, provider, id string) (payments.Method, bool) {
	if id != "" {
		m, ok := methodByID(s, id)
		return m, ok && m.Type == provider && provider != "custom"
	}
	var found payments.Method
	count := 0
	for _, m := range s.Methods {
		if m.Type == provider && provider != "custom" {
			found = m
			count++
		}
	}
	return found, count == 1
}
func (a *App) paypalReturn(w http.ResponseWriter, r *http.Request) {
	unlock := a.lockCheckout("capture_" + r.URL.Query().Get("donation"))
	defer unlock()
	d, e := a.donation(r.URL.Query().Get("donation"))
	if e != nil || d.MethodType != "paypal" || subtle.ConstantTimeCompare([]byte(r.URL.Query().Get("status_token")), []byte(d.StatusToken)) != 1 || r.URL.Query().Get("token") != d.ProviderRef {
		fail(w, 400, "付款返回信息无效")
		return
	}
	if e = a.expireDonation(r.Context(), d.ID, time.Now()); e != nil {
		internalError(w)
		return
	}
	if d, e = a.donation(d.ID); e != nil {
		internalError(w)
		return
	}
	s, e := a.settings()
	if e != nil {
		internalError(w)
		return
	}
	m, ok := methodByID(s, d.MethodID)
	if !ok || m.Type != "paypal" {
		fail(w, 400, "支付方式配置已更改")
		return
	}
	if d.Status == "pending" {
		c, err := a.Payments.CapturePayPal(r.Context(), m, d.ProviderRef)
		if err != nil || !c.Paid {
			fail(w, 502, "PayPal 尚未完成付款。请稍后检查捐赠状态。")
			return
		}
		if c.DonationID == "" {
			c.DonationID = d.ID
		}
		if e = a.settle(r, "paypal", c, s); e != nil {
			fail(w, 400, "PayPal 付款与订单不匹配")
			return
		}
	}
	returnURL := a.PublicURL + "/?donation=" + url.QueryEscape(d.ID) + "&status_token=" + url.QueryEscape(d.StatusToken)
	if d.ProjectID != "" {
		returnURL += "&project=" + url.QueryEscape(d.ProjectID)
	}
	http.Redirect(w, r, returnURL, http.StatusSeeOther)
}
func limitOffset(r *http.Request) (int, int) {
	l, _ := strconv.Atoi(r.URL.Query().Get("limit"))
	if l <= 0 || l > 500 {
		l = 100
	}
	o, _ := strconv.Atoi(r.URL.Query().Get("offset"))
	if o < 0 {
		o = 0
	}
	return l, o
}
func readBody(r *http.Request) ([]byte, error) { return io.ReadAll(r.Body) }
