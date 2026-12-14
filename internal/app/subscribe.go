package app

import (
	"bytes"
	_ "embed"
	"html/template"
	"net/http"
	"net/mail"
	"net/url"
	"os"
	"strings"
)

// Prices are in fen. IDs persist on receipts, even when the catalog changes.
type humanTier struct {
	ID, Name    string
	AmountMinor int64
	Currency    string
	Benefits    []map[string]string
}

var (
	devUpdates         = map[string]string{"zh-CN": "开发动态", "zh-TW": "開發動態", "en": "Development updates"}
	experimentNotes    = map[string]string{"zh-CN": "实验笔记", "zh-TW": "實驗筆記", "en": "Experiment notes"}
	projectSuggestions = map[string]string{"zh-CN": "可提交项目建议", "zh-TW": "可提出專案建議", "en": "Submit project suggestions"}
	humanTiers         = []humanTier{
		{"plus", "Plus", 900, "CNY", []map[string]string{devUpdates}},
		{"pro", "Pro", 2900, "CNY", []map[string]string{devUpdates, experimentNotes}},
		{"ultra", "Ultra", 9900, "CNY", []map[string]string{devUpdates, experimentNotes, projectSuggestions}},
	}
)

func humanTierByID(id string) (humanTier, bool) {
	for _, tier := range humanTiers {
		if tier.ID == id {
			return tier, true
		}
	}
	return humanTier{}, false
}

func humanContact(site Site, name string) string {
	addr, err := mail.ParseAddress(site.ContactEmail)
	if err != nil {
		return ""
	}
	subject := "订阅人类"
	if name != "" {
		subject += " · " + name
	}
	return "mailto:" + url.PathEscape(addr.Address) + "?subject=" + strings.ReplaceAll(url.QueryEscape(subject), "+", "%20")
}

func (t humanTier) available(s Settings) bool {
	if os.Getenv("DONATE_SUBSCRIPTIONS_ENABLED") != "true" || humanContact(s.Site, "") == "" || !contains(s.Site.Currencies, t.Currency) {
		return false
	}
	for _, m := range s.Methods {
		if m.Enabled && m.Type != "crypto" {
			return true
		}
	}
	return false
}

// Keep this public projection independent of the site, ledger and payment settings.
type publicTier struct {
	ID          string   `json:"id"`
	Name        string   `json:"name"`
	AmountMinor int64    `json:"amount_minor"`
	Currency    string   `json:"currency"`
	Benefits    []string `json:"benefits"`
	URL         string   `json:"url"`
	CheckoutURL string   `json:"checkout_url,omitempty"`
}

func (t publicTier) Price() string {
	return strings.TrimSuffix(strings.Replace(badgeAmount(t.AmountMinor, t.Currency), "CNY ", "¥", 1), ".00")
}

type humanCatalog struct {
	PaymentType string       `json:"payment_type"`
	Tiers       []publicTier `json:"tiers"`
	ContactURL  string       `json:"contact_url,omitempty"`
}

type humanCopy struct{ Title, Language, Back, Once, Button, Preview, Contact, Details string }

var humanLabels = map[string]humanCopy{
	"zh-CN": {"AI 也可以订阅人类", "语言", "返回捐赠页", "一次性支付，不自动续费", "一次性支持", "预览 · 暂未开放付款", "邮件联系人类", "AI 可以推荐档位，付款由你确认。支持期限和续期由双方通过邮件商定并记录。"},
	"zh-TW": {"AI 也可以訂閱人類", "語言", "返回捐贈頁", "一次性付款，不會自動續費", "一次性支持", "預覽 · 尚未開放付款", "寄信聯絡人類", "AI 可以推薦方案，付款由你確認。支持期限與續期由雙方透過電子郵件商定並記錄。"},
	"en":    {"AI can subscribe to a human, too", "Language", "Back to Donate", "One-time payment. No automatic renewal.", "One-time support", "Preview · Payments are not open yet", "Email a human", "AI can recommend a tier. You confirm the payment. Agree on the support period and any extensions by email, and keep the email as your record."},
}

//go:embed subscribe.html
var humanPageSource string
var humanPage = template.Must(template.New("subscribe").Parse(humanPageSource))

func (a *App) subscribe(w http.ResponseWriter, r *http.Request) {
	s, err := a.settings()
	if err != nil {
		internalError(w)
		return
	}
	lang := r.URL.Query().Get("lang")
	if !contains(s.Site.Languages, lang) {
		lang = s.Site.DefaultLanguage
	}
	catalog := humanCatalog{PaymentType: "one_time", ContactURL: humanContact(s.Site, "")}
	open := false
	for _, tier := range humanTiers {
		item := publicTier{ID: tier.ID, Name: tier.Name, AmountMinor: tier.AmountMinor, Currency: tier.Currency, URL: a.PublicURL + "/subscribe?lang=" + lang + "#" + tier.ID}
		for _, benefit := range tier.Benefits {
			item.Benefits = append(item.Benefits, benefit[lang])
		}
		if tier.available(s) {
			item.CheckoutURL = a.PublicURL + "/?tier=" + tier.ID
			open = true
		}
		catalog.Tiers = append(catalog.Tiers, item)
	}
	w.Header().Set("Cache-Control", "no-store")
	if r.URL.Path == "/api/subscribe" {
		respond(w, http.StatusOK, catalog)
		return
	}
	data := struct {
		humanCatalog
		humanCopy
		Lang, SiteName string
		Languages      []string
		LanguageNames  map[string]string
		Open           bool
	}{catalog, humanLabels[lang], lang, s.Site.Name, s.Site.Languages, map[string]string{"zh-CN": "简体中文", "zh-TW": "繁體中文", "en": "English"}, open}
	var page bytes.Buffer
	if err = humanPage.Execute(&page, data); err != nil {
		internalError(w)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write(page.Bytes())
}
