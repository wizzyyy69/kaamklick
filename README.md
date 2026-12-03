# KaamKlick: Telegram bot + website (Netlify)

```
public/index.html, privacy.html     the website
netlify/functions/telegram.js       the bot (webhook)
netlify/functions/setup.js          one-time webhook + commands setup
netlify.toml                        Netlify config
```

# Quick start
1. Netlify > Add new site > Deploy manually: drag this whole folder in (or import from GitHub).
2. Site configuration > Environment variables: add `BOT_TOKEN` (from BotFather) and `CHANNEL` (e.g. `@YourChannel`). Redeploy.
3. Add @KaamKlickbot as admin of your channel, then open `https://YOUR-SITE.netlify.app/.netlify/functions/setup` once.
4. Message the bot with /start.

`CHANNEL_URL` is only needed for private channels (invite link). If `CHANNEL` is unset, the join lock is off.
Privacy Policy URL for BotFather: `https://YOUR-SITE.netlify.app/privacy.html`
