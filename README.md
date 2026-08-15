# UNC Coin Discord Server

Code to provision and run a Discord community server covering **UNC Coin crypto**, **online earning**, and **mobile mining**, plus a small bot that keeps it active (welcome messages, basic commands).

Discord does not allow servers to be created via bot API — only a logged-in human can click "Create Server." This repo automates everything *after* that one manual click: roles, categories, channels, topics, and an always-on bot.

## What gets created

**Roles:** Founder, Moderator, Crypto Trader, Mobile Miner, VIP, Member

**Categories & channels:**
- 📢 WELCOME — `#welcome`, `#rules`, `#announcements`
- 💰 UNC COIN CRYPTO — `#unc-coin-chat`, `#price-updates`, `#trading-signals`, `#wallet-support`
- 🌐 ONLINE EARNING — `#online-earning-chat`, `#earning-opportunities`, `#earning-tips`
- 📱 MOBILE MINING — `#mobile-mining-chat`, `#mining-guides`, `#mining-support`
- 🎉 COMMUNITY — `#general`, `#introductions`, `#memes`, voice channel
- 🔧 SUPPORT — `#help-desk`, `#suggestions`, `#bot-commands`

Edit `src/server-structure.js` to add/remove/rename anything before running setup.

## Step-by-step: make this functional

### 1. Create the Discord server (manual, one-time)
1. Open Discord → click **+** in the server list → **Create My Own** → **Create a server for me and my friends**.
2. Name it "UNC Coin" (or whatever you want).

### 2. Create a bot application
1. Go to https://discord.com/developers/applications → **New Application** → name it (e.g. "UNC Coin Bot").
2. Left sidebar → **Bot** → **Reset Token** → copy the token (you'll only see it once).
3. On the same Bot page, enable **Message Content Intent** and **Server Members Intent** under "Privileged Gateway Intents."

### 3. Invite the bot to your server
1. Left sidebar → **OAuth2** → **URL Generator**.
2. Scopes: check `bot`.
3. Bot Permissions: check `Administrator` (simplest for setup; you can narrow it later to Manage Roles, Manage Channels, Send Messages, Read Message History).
4. Copy the generated URL, open it in your browser, and authorize the bot into your server.

### 4. Get your server ID
1. In Discord: **User Settings → Advanced → Developer Mode** → enable.
2. Right-click your server icon → **Copy Server ID**.

### 5. Configure and run
```bash
git clone <this-repo-url>
cd UNC_DICORD
cp .env.example .env
# edit .env: paste DISCORD_BOT_TOKEN and DISCORD_GUILD_ID
npm install
npm run setup   # creates roles, categories, and channels
npm start        # starts the always-on bot (welcome messages, !ping, !help)
```

`npm run setup` is idempotent — re-running it skips roles/channels that already exist, so it's safe to run again after editing `server-structure.js`.

### 6. Keep the bot running 24/7
`npm start` only stays up while your terminal/process is alive. To keep it running continuously, deploy it to a small always-on host, for example:
- **Railway / Render / Fly.io** — connect this repo, set `DISCORD_BOT_TOKEN` as an environment variable, deploy `npm start` as a worker process.
- **A VPS** with `pm2 start src/bot.js --name unc-coin-bot` to keep it alive and auto-restart.
- **A Raspberry Pi / home server** running `node src/bot.js` under `systemd` or `pm2`.

### 7. Grow the community
- Post an invite link (Server Settings → Invites) wherever you promote UNC Coin.
- Pin rules and a short intro in `#welcome` and `#rules`.
- Use `#announcements` for price/mining updates; consider a second bot (e.g. a crypto price-ticker bot) if you want live UNC Coin price feeds.

## Notes
- Never commit your real `.env` — it's already in `.gitignore`.
- If you regenerate the bot token, update `.env` and restart the bot.
