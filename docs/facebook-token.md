# Getting a long-lived Facebook Page access token

The homepage "Fresh from our Facebook" section shows the latest 3 posts from the Pinnacle Facebook Page. It needs a **Page access token** that does not expire. Until one is added, the section shows placeholder cards (the site still works).

You need to be an **admin of the Facebook Page** (Page ID `1058284230703084`).

## 1. Create a Meta app (one time)
1. Go to https://developers.facebook.com/apps and sign in with the account that manages the Page.
2. **Create app** › use case **Other** › type **Business**. Name it e.g. "Pinnacle website".
3. In the app, open **App settings › Basic** and note the **App ID** and **App secret** (keep the secret private).

## 2. Get a short-lived user token
1. Open the Graph API Explorer: https://developers.facebook.com/tools/explorer
2. Choose your app in **Meta App**.
3. Under **Permissions**, add `pages_show_list` and `pages_read_engagement`.
4. Click **Generate Access Token** and approve. This user token lasts about an hour.

## 3. Exchange it for a long-lived user token (60 days)
Paste this into a browser (replace the three values):

```
https://graph.facebook.com/v21.0/oauth/access_token?grant_type=fb_exchange_token&client_id=APP_ID&client_secret=APP_SECRET&fb_exchange_token=SHORT_LIVED_USER_TOKEN
```

Copy the `access_token` from the response.

## 4. Get the Page token (does not expire)
```
https://graph.facebook.com/v21.0/me/accounts?access_token=LONG_LIVED_USER_TOKEN
```

Find the entry whose `id` is `1058284230703084` and copy its `access_token`. A Page token obtained from a long-lived user token has no expiry.

Check it in the Access Token Debugger (https://developers.facebook.com/tools/debug/accesstoken/): **Expires** should say **Never**.

## 5. Add it to the site
- Locally: in `.env.local` set `FB_PAGE_ACCESS_TOKEN=...` (and `FB_PAGE_ID=1058284230703084`).
- On Vercel: **Project › Settings › Environment Variables**, add the same two, then redeploy.

The posts refresh at most once an hour. Never commit the token to Git or put it in a `NEXT_PUBLIC_` variable.

## If it stops working
The token stops working if the person who created it loses admin rights, changes their Facebook password, or the app is removed. Repeat steps 2–5. The site shows placeholder cards in the meantime; check the server logs for `[facebook]` messages.
