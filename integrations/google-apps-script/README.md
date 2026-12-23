# Standalone Google Apps Script newsletter API

This script is for a standalone Apps Script project created at [script.google.com](https://script.google.com). It creates its own spreadsheet on first setup, stores email addresses and timestamps, rejects invalid addresses, ignores the newsletter form's `bot-field` honeypot, and avoids duplicate subscriptions.

## Deploy the API

1. Open [script.google.com](https://script.google.com) and create a **New project**.
2. Replace the contents of `Code.gs` with the code in this folder's [`Code.gs`](./Code.gs), then save.
3. Select `setupNewsletterApi` in the function menu and click **Run**. Approve the requested Google Sheets permissions. This creates a spreadsheet and stores its ID in the script's properties. Find the spreadsheet URL in the execution log.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then deploy.
6. Approve deployment access and copy the URL ending in `/exec`. That is the public API URL.
7. Open the `/exec` URL in a browser. It should return a JSON health response.

Google's current [Web app guide](https://developers.google.com/apps-script/guides/web) documents the deployment flow and access settings. Apps Script's [Content Service](https://developers.google.com/apps-script/guides/content) returns JSON and redirects it to a one-time Google-hosted URL.

## Send a subscription

The endpoint accepts form-encoded or JSON `POST` requests. Form fields supported: `email`, optional `form-name=newsletter`, and optional `bot-field`.

```sh
curl -L -X POST 'YOUR_DEPLOYED_WEB_APP_URL/exec' \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  --data-urlencode 'form-name=newsletter' \
  --data-urlencode 'email=person@example.com'
```

Example response: `{"ok":true,"message":"Thank you for subscribing."}`. A duplicate address returns `ok: true` with an already-subscribed message.

## Website integration

The Angular `NewsletterService` posts the email and honeypot fields directly to the deployed Apps Script `/exec` URL. It sends a URL-encoded request in `no-cors` mode because Apps Script Content Service does not allow the script to set a custom CORS header. The browser cannot read the response in this mode, so the page can report that the request was sent but cannot confirm whether it was saved.

The endpoint is configured in [`newsletter.service.ts`](../../src/app/services/newsletter.service.ts). The Apps Script web app must be deployed with access set to **Anyone** so visitors can submit subscriptions without signing in to Google.
