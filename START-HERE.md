# Turn on AI replies for Meet Hind

The chat can open pages and shop categories as soon as its script is installed. Stock lookups read the published shop catalogue. OpenRouter replies start once a Cloudflare Worker is deployed and its URL is in the chat configuration.

## 1. Update the website files

Copy `site/sections/assistant/` into the `sections/` folder in your portfolio repository. Replace the earlier assistant files when prompted. Keep `backend/` in the extracted folder on your computer so you can deploy it separately.

If the chat already appears on a page, keep its existing CSS link and script tag. Remove an old `data-endpoint` attribute so that page uses the new shared configuration. Keep your `data-mascot` attribute if you use one.

For pages beside `index.html` that still need the widget, put these inside the page's `<head>`.

```html
<link rel="stylesheet" href="sections/assistant/assistant.css">
<script src="sections/assistant/assistant.js" defer></script>
```

For `withLoveHanooode/shop.html`, use the paths below. The shop needs the widget script to activate the category from a link.

```html
<link rel="stylesheet" href="../sections/assistant/assistant.css">
<script src="../sections/assistant/assistant.js" defer></script>
```

## 2. Deploy the Worker and add your key

Install Node.js if you need it. Open the extracted `backend/` folder in VS Code, open its terminal, and run these commands in order. Wrangler opens the Cloudflare sign-in in your browser if needed.

```sh
npx wrangler@latest login
npx wrangler@latest deploy
npx wrangler@latest secret put OPENROUTER_API_KEY
```

Create a key on the [OpenRouter Keys page](https://openrouter.ai/keys). Paste it into the prompt for the last command. Your key belongs in the Worker secret. The website only needs the public Worker URL printed by deploy.

The Worker uses the OpenRouter free-model router and accepts requests from `https://hindhammad24.github.io`. If you publish the site under another domain, update `SITE_ORIGIN` in `wrangler.toml` and deploy again. Use only the scheme and domain there, without the repo path or a trailing slash.

## 3. Connect the website

Open `sections/assistant/chat-config.json` in your portfolio repository and paste your Worker URL in the quotes after `endpoint`. Make sure you use the exact URL from Wrangler.

```json
{
  "endpoint": "https://meet-hind-chat.YOUR-SUBDOMAIN.workers.dev"
}
```

Commit and push the updated website files to GitHub. After GitHub Pages updates, open your portfolio and ask **How did Hind use 3D modeling in SkyConnect?** A reply marked **AI reply** confirms the model answered. Follow up with **Why did she use it?** to test conversation context.

Try **Take me to greeting cards** from the home page. The shop should open with **Cards** selected. You can also open **Shop categories** inside the chat to jump to any category.

If you see **Using the portfolio guide**, the Worker URL is still blank. If you see **Live chat is unavailable**, check that the Worker URL matches the deployment, the Cloudflare secret is saved as `OPENROUTER_API_KEY`, and `SITE_ORIGIN` matches the site domain. Navigation and catalogue lookups work while the AI is unavailable.
