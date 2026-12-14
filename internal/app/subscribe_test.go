package app

import (
	"html"
	"net/http"
	"net/url"
	"strings"
	"testing"
)

func TestHumanCatalog(t *testing.T) {
	t.Setenv("DONATE_SUBSCRIPTIONS_ENABLED", "")
	a := testApp(t)
	s := testSettings(t, a, customMethod())
	s.Site.ContactEmail = "Maintainer <human+support@example.org>"
	if err := a.saveSettings(s); err != nil {
		t.Fatal(err)
	}
	for lang, title := range map[string]string{"zh-CN": "AI 也可以订阅人类", "zh-TW": "AI 也可以訂閱人類", "en": "AI can subscribe to a human, too"} {
		page := requestJSON(t, a.Routes(), "GET", "/subscribe?lang="+lang, nil, nil)
		expectStatus(t, page, 200)
		markup := html.UnescapeString(page.Body.String())
		res := requestJSON(t, a.Routes(), "GET", "/api/subscribe?lang="+lang, nil, nil)
		expectStatus(t, res, 200)
		catalog := decodeResponse[humanCatalog](t, res)
		if !strings.Contains(markup, title) || strings.Count(markup, "disabled") != 3 || len(catalog.Tiers) != 3 || catalog.PaymentType != "one_time" ||
			!strings.Contains(markup, catalog.ContactURL) || !strings.HasPrefix(catalog.ContactURL, "mailto:human+support@example.org?subject=") {
			t.Fatalf("catalog or preview mismatch: %s / %s", res.Body, markup)
		}
		for i, item := range catalog.Tiers {
			if item.CheckoutURL != "" || item.Currency != "CNY" || item.AmountMinor != []int64{900, 2900, 9900}[i] || len(item.Benefits) != i+1 ||
				!strings.Contains(markup, "<h2>"+item.Name+"</h2>") || !strings.Contains(markup, []string{"¥9<", "¥29<", "¥99<"}[i]) {
				t.Fatalf("invalid %s tier: %+v", lang, item)
			}
			for _, benefit := range item.Benefits {
				if !strings.Contains(markup, "<li>"+benefit+"</li>") {
					t.Fatalf("missing %q", benefit)
				}
			}
		}
	}
	if res := requestJSON(t, a.Routes(), "POST", "/api/subscribe", map[string]any{}, nil); res.Code != 404 && res.Code != 405 {
		t.Fatalf("catalog POST returned %d", res.Code)
	}
	in := donationInput{TierID: "plus", MethodID: "qr", AcceptedTerms: true, AmountMinor: 1, Currency: "USD"}
	expectStatus(t, requestJSON(t, a.Routes(), "POST", "/api/donations", in, nil), 403)
	if countRows(t, a, "donations") != 0 {
		t.Fatal("preview created a checkout")
	}
}

func TestHumanCheckout(t *testing.T) {
	t.Setenv("DONATE_SUBSCRIPTIONS_ENABLED", "true")
	a := testApp(t)
	s := testSettings(t, a, customMethod())
	in := donationInput{TierID: "plus", MethodID: "qr", AcceptedTerms: true, AmountMinor: 1, Currency: "USD", Name: "Private Supporter", Email: "private@example.org", Public: true, PublicThanks: true}
	post := func(v donationInput) int { return requestJSON(t, a.Routes(), "POST", "/api/donations", v, nil).Code }
	if post(in) != 403 {
		t.Fatal("no contact address must keep payments closed")
	}
	s.Site.ContactEmail = "human@example.org"
	if err := a.saveSettings(s); err != nil {
		t.Fatal(err)
	}
	bad := in
	bad.TierID = "unknown"
	if post(bad) != 400 {
		t.Fatal("unknown tier accepted")
	}
	p := projectCreateFixture(t, a, "goal", "CNY", 30000, true)
	bad = in
	bad.ProjectID = p.ID
	if post(bad) != 400 {
		t.Fatal("tier linked to project")
	}
	expectStatus(t, requestJSON(t, http.HandlerFunc(a.manualDonation), "POST", "/api/admin/donations", in, nil), 400)
	ordinary := createCustom(t, a, donationInput{AmountMinor: 900, Currency: "CNY", ProjectID: p.ID}, "ordinary-donation-same-price")
	expectStatus(t, confirmCustom(t, a, ordinary.ID, map[string]any{}), 200)
	before := requestJSON(t, a.Routes(), "GET", "/badge.svg?currency=CNY", nil, nil)
	expectStatus(t, before, 200)
	for i, id := range []string{"plus", "pro", "ultra"} {
		in.TierID = id
		in.AmountMinor, in.Currency = 1, "USD"
		key := "one-time-human-support-" + id
		checkout := createCustom(t, a, in, key)
		in.AmountMinor, in.Currency = 0, ""
		if retry := createCustom(t, a, in, key); retry.ID != checkout.ID {
			t.Fatal("client price affected retry")
		}
		statusURL := "/api/donations/" + checkout.ID + "?token=" + checkout.StatusToken
		pending := requestJSON(t, a.Routes(), "GET", statusURL, nil, nil)
		if strings.Contains(pending.Body.String(), "contact_url") {
			t.Fatal("premature receipt")
		}
		expectStatus(t, confirmCustom(t, a, checkout.ID, map[string]any{}), 200)
		d, err := a.donation(checkout.ID)
		if err != nil || d.TierID != id || d.Currency != "CNY" || d.AmountMinor != []int64{900, 2900, 9900}[i] || d.Public || d.PublicThanks || d.Status != "confirmed" {
			t.Fatalf("incorrect ledger record: %+v / %v", d, err)
		}
		receipt := decodeResponse[map[string]any](t, requestJSON(t, a.Routes(), "GET", statusURL, nil, nil))
		link, err := url.Parse(receipt["contact_url"].(string))
		if err != nil || link.Scheme != "mailto" || link.Opaque != "human@example.org" || len(link.Query()) != 1 || link.Query().Get("subject") != "订阅人类 · "+receipt["tier_name"].(string) || receipt["tier_id"] != id {
			t.Fatalf("invalid contact link: %v", link)
		}
	}
	admin := requestJSON(t, http.HandlerFunc(a.listDonations), "GET", "/api/admin/donations", nil, nil)
	if strings.Count(admin.Body.String(), `"tier_id"`) != 3 {
		t.Fatalf("tier not visible to administrator: %s", admin.Body)
	}
	totals, err := a.stats("CNY")
	if err != nil || totals.Count != 1 || totals.TotalMinor != 900 || len(totals.ByCurrency) != 1 || totals.ByCurrency[0].TotalMinor != 900 || totals.Methods[0].Count != 1 || totals.Daily[0].Count != 1 || projectReadFixture(t, a, p.ID).RaisedMinor != 900 {
		t.Fatalf("incorrect totals: %+v / %v", totals, err)
	}
	if after := requestJSON(t, a.Routes(), "GET", "/badge.svg?currency=CNY", nil, nil); after.Body.String() != before.Body.String() {
		t.Fatal("badge changed")
	}
	catalog := requestJSON(t, a.Routes(), "GET", "/api/subscribe", nil, nil)
	if strings.Contains(catalog.Body.String(), "Private") || strings.Contains(catalog.Body.String(), "private@") || strings.Contains(catalog.Body.String(), "never-public") || strings.Count(catalog.Body.String(), "checkout_url") != 3 {
		t.Fatalf("bad public catalog: %s", catalog.Body)
	}
}
