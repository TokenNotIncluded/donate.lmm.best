package app

import (
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"testing"
	"time"
)

func uncertainStripeCheckout(t *testing.T, a *App, key string) (donationInput, Donation) {
	t.Helper()
	m := stripeMethod("card")
	testSettings(t, a, m)
	in := donationInput{AmountMinor: 1500, Currency: "USD", MethodID: m.ID, AcceptedTerms: true}
	raw, err := json.Marshal(in)
	if err != nil {
		t.Fatal(err)
	}
	now := time.Now().UTC()
	d := Donation{
		ID: randomToken(), StatusToken: randomToken(), AmountMinor: in.AmountMinor,
		Currency: in.Currency, MethodID: m.ID, MethodType: m.Type, MethodName: m.Name,
		Status: "pending", Source: "checkout", CheckoutKey: key, CheckoutDigest: digest(string(raw)),
		CreatedAt: now.Add(-20 * time.Minute).Format(time.RFC3339Nano),
		ExpiresAt: now.Add(25 * time.Minute).Format(time.RFC3339Nano),
	}
	tx, err := a.DB.Begin()
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback()
	if err = insertDonation(tx, d); err != nil {
		t.Fatal(err)
	}
	if err = tx.Commit(); err != nil {
		t.Fatal(err)
	}
	return in, d
}

func TestStripeRejectedExpiryReturnsTerminalReceiptWithoutRecreatingCheckout(t *testing.T) {
	a := testApp(t)
	key := "stripe-late-retry-expiry-0001"
	in, d := uncertainStripeCheckout(t, a, key)
	calls := 0
	a.Payments.Client = &http.Client{Transport: mockTransport(func(r *http.Request) (*http.Response, error) {
		calls++
		raw, err := io.ReadAll(r.Body)
		if err != nil {
			t.Fatal(err)
		}
		form, err := url.ParseQuery(string(raw))
		if err != nil {
			t.Fatal(err)
		}
		if calls == 1 {
			expires, _ := time.Parse(time.RFC3339Nano, d.ExpiresAt)
			if r.Header.Get("Idempotency-Key") != "donation-"+d.ID || form.Get("expires_at") != strconv.FormatInt(expires.Unix(), 10) {
				t.Fatal("late recovery changed the original provider key or expiry")
			}
			return providerResponse(http.StatusBadRequest, map[string]any{"error": map[string]string{
				"type": "invalid_request_error", "param": "expires_at", "message": "expiry is too soon",
			}}), nil
		}
		if r.Header.Get("Idempotency-Key") == "donation-"+d.ID || form.Get("client_reference_id") == d.ID {
			t.Fatal("an explicit new donation reused the rejected checkout identity")
		}
		return providerResponse(http.StatusOK, map[string]string{"id": "cs_test_fresh_expiry", "url": "https://checkout.stripe.com/c/pay/fresh-expiry"}), nil
	})}
	headers := map[string]string{"Idempotency-Key": key}
	for range 2 {
		rr := requestJSON(t, a.Routes(), http.MethodPost, "/api/donations", in, headers)
		expectStatus(t, rr, http.StatusOK)
		receipt := decodeResponse[checkoutResponse](t, rr)
		if receipt.ID != d.ID || receipt.StatusToken != d.StatusToken || receipt.Status != "expired" || receipt.CheckoutURL != "" {
			t.Fatalf("rejected session did not retain its terminal receipt: %#v", receipt)
		}
	}
	if calls != 1 || countRows(t, a, "donations") != 1 || countRows(t, a, "notification_jobs") != 0 {
		t.Fatal("expiry rejection automatically recreated a checkout or recorded a payment")
	}
	headers["Idempotency-Key"] = "stripe-explicit-fresh-checkout-0002"
	rr := requestJSON(t, a.Routes(), http.MethodPost, "/api/donations", in, headers)
	expectStatus(t, rr, http.StatusOK)
	receipt := decodeResponse[checkoutResponse](t, rr)
	if calls != 2 || receipt.ID == d.ID || receipt.Status != "pending" || receipt.CheckoutURL == "" || countRows(t, a, "donations") != 2 {
		t.Fatalf("explicit fresh donation could not continue payment: %#v", receipt)
	}
}

func TestStripeExpiryRejectionCannotOverwriteConcurrentVerifiedPayment(t *testing.T) {
	a := testApp(t)
	key := "stripe-late-expiry-paid-race-0001"
	in, d := uncertainStripeCheckout(t, a, key)
	m := stripeMethod("card")
	a.Payments.Client = &http.Client{Transport: mockTransport(func(*http.Request) (*http.Response, error) {
		evidence := d
		evidence.ProviderRef = "cs_test_late_verified"
		expectStatus(t, stripeWebhook(t, a, m.ID, stripeEvent("evt_late_verified_expiry", "checkout.session.completed", stripePaidObject(evidence)), m.Config["webhook_secret"]), http.StatusOK)
		return providerResponse(http.StatusBadRequest, map[string]any{"error": map[string]string{"type": "invalid_request_error", "param": "expires_at"}}), nil
	})}
	rr := requestJSON(t, a.Routes(), http.MethodPost, "/api/donations", in, map[string]string{"Idempotency-Key": key})
	expectStatus(t, rr, http.StatusOK)
	receipt := decodeResponse[checkoutResponse](t, rr)
	if receipt.ID != d.ID || receipt.Status != "confirmed" || countRows(t, a, "notification_jobs") != 1 || countRows(t, a, "provider_events") != 1 {
		t.Fatalf("expiry rejection overwrote verified payment: %#v", receipt)
	}
}
