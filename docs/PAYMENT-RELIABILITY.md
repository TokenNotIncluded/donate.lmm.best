# Payment reliability

Payment recovery preserves the original donation, amount, currency and provider
request identity. A browser return, a wallet hash or a local timeout is not a
successful payment. The ledger changes only after verified provider evidence or
the configured chain finality checks.

## Checkout and recovery

The browser snapshots the complete donation before refreshing the donor session
and disables editable payment controls while submission is in progress. This
keeps the amount, currency, payment method and chain selection together.

Before submitting, the browser saves an opaque request digest and an idempotency
key in the current tab's session storage. The digest includes the donor identity;
it contains no donor name, email or message in plaintext. A lost response or page
reload can therefore retry the same intent with the same key. A different donor
or request receives a different key. Storage errors fall back to the in-memory
key. An accepted receipt or an explicit new donation clears the pending intent.

Payment requests time out after 75 seconds; donor-session requests time out after
15 seconds. A timeout restores the form and preserves the retry key. It does not
cancel a payment that the provider may already have accepted.

Wallet results remain bound to the donation that opened the wallet. If a donor
switches receipts while the wallet is open, the transaction ID is still submitted
for the original donation. Late success or error responses do not replace the
current receipt's content.

## Regression coverage

| Failure path | Recovery behavior | Automated coverage |
| --- | --- | --- |
| Amount or currency changes during a slow session refresh | Submit the original complete intent; unlock controls after completion | Browser checkout scenarios |
| Checkout response is lost, then the donor reloads | Reuse the same key for the same donor and request; do not duplicate the intent | Browser checkout scenarios; provider retry integration tests |
| Session storage is blocked or its saved key is malformed | Continue using a valid in-memory key or replace the malformed key | Browser checkout scenarios |
| Wallet broadcast finishes after switching receipts | Submit the hash with the original receipt's token and network | Browser checkout scenarios |
| Waffo store has an applicable promotion code | Explicitly disable promotion codes so the selected donation amount remains the charged amount | `TestWaffoSignedCheckoutIncludesTaxInSelectedAmount` |
| PayPal capture succeeds, but a subsequent order read would fail | Settle directly from complete, validated capture evidence; retain lookup recovery for incomplete responses | `TestPayPalCaptureUsesCompleteEvidenceWithoutOrderRead` and existing capture recovery tests |
| Stripe rejects a late retry's persisted expiry | Return the original terminal receipt after a definite expiry validation rejection; only an explicit new donation creates a new intent | Stripe error-classification tests and `checkout_recovery_test.go` |
| A settled crypto donation retains another pending hash | Skip the settled donation in the worker queue, subscriptions and next-wake calculation | `TestCryptoWorkerSkipsUnresolvedHashesOfSettledDonations` |
| An RPC returns a replaced or not-yet-final failed transaction | Retry until canonicality and finality establish a terminal result | EVM, TRON and Solana evidence tests |

Stripe expiry recovery accepts only HTTP 400 with `error.type` equal to
`invalid_request_error` and `error.param` equal to `expires_at`. The database
update also requires a pending donation with no stored provider reference or
checkout URL. A concurrently confirmed payment is preserved. Network failures,
rate limits, server errors and idempotency conflicts keep the original request
retryable; the implementation does not rotate its provider key or expiry.

## Running the checks

Use the repository's Go toolchain requirement and installed browser-test
dependencies. The browser runner creates and removes a temporary SQLite data
directory and uses mocked hosted payments, chain responses and wallet actions.
No real charge or blockchain transfer is required.

```sh
go vet -mod=readonly ./...
go test -mod=readonly -race ./... -count=1
DONATE_BROWSER_FOCUS=checkout npm run test:browser
npm run test:browser
```

`PLAYWRIGHT_CHROMIUM_EXECUTABLE` can select an existing Chromium installation.
`DONATE_TEST_PORT` selects the loopback test port. Generated screenshots and
acceptance output stay in the ignored `output/` directory.

These checks cover application behavior. After deploying, a separately
authorized provider test payment should also check the actual merchant's
enabled currencies, checkout redirect, signed callback delivery and final
receipt. A successful health endpoint does not exercise that merchant flow.

## Verification record — 2026-11-22

- Go 1.27.4: `go vet -mod=readonly ./...` and the complete
  `go test -mod=readonly -race ./... -count=1` suite passed.
- The complete isolated browser run passed 37 scenarios. The five checkout
  scenarios passed again after the network-error text was localized.
- Browser checks used the development machine's installed Chromium and cached
  Playwright 1.65.1. The repository's declared dependency versions were unchanged.
- The original implementation failed the new hosted-payment, chain-worker,
  chain-finality and checkout regression cases when tested with isolated source
  overlays or a source snapshot. The repaired implementations passed.
- Desktop and 390/320-pixel layouts passed overflow checks; the 390-pixel retry
  and recovered-receipt screenshots were also visually inspected.

## Provider references

- [Waffo checkout: promotion-code defaults and explicit controls](https://docs.waffo.ai/api-reference/endpoints/orders/create-checkout-session)
- [PayPal capture: complete resource responses](https://developer.paypal.com/api/orders/v2/orders-capture)
- [Stripe Checkout Session expiry](https://docs.stripe.com/api/checkout/sessions/create)
- [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests)
