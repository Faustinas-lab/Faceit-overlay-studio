# FACEIT Overlay Studio

**Made by Faustinas.** An independent, lightweight CS2 streaming overlay for OBS and browser-source compatible streaming tools. No cloud account, backend hosting, paid dependencies, tracking, or preconfigured player is required. The demo mode works offline.

## Features

- FACEIT nickname, skill level, ELO, session ELO change, session wins/losses and lifetime average K/D.
- Customizable transparent statistics and event browser sources, with drag-to-position preview, scale, colors and field visibility.
- Manual animated ACE, CLUTCH, MATCH WIN and LEVEL UP events. Live data automatically triggers match win or level-up alerts when the relevant value increases; if both increase in one refresh, level-up takes precedence.
- Live FACEIT refresh every 60 seconds; demo simulations, explicit session reset and connection status. The session begins on successful connection, not midnight. Session record is the difference between lifetime match/win counters (non-wins count as losses).
- Appearance and placement settings are stored locally in the dashboard browser. The key is held only in server RAM and must be entered again if the process restarts. Switching to Demo clears the key from application state.

## Quick start

1. Install [Node.js 22 or newer](https://nodejs.org/) and extract this project.
2. In the project folder run `npm start` (no `npm install` is needed).
3. Open `http://127.0.0.1:3210` in a browser. The default is **Demo Player**, not real FACEIT data. You can try the interface without an API key.
4. Open [FACEIT Developer Portal](https://developers.faceit.com/), create your own app in App Studio and obtain your own **server-side Data API key**. See [official API key guidance](https://docs.faceit.com/getting-started/authentication/api-keys/).
5. In Overlay Studio, enter your own FACEIT nickname and paste your own key, then select **Connect player**. A valid key and publicly accessible CS2 profile/stats are required. The application cannot issue keys itself.
6. In OBS, add two browser sources with the URLs from **Widget links**. Set each source to **1920 × 1080** (or your matching 16:9 canvas). Stats are at `/overlay`; alerts are at `/events`. Keep the Node server running while streaming. TikTok LIVE Studio support depends on version and availability of browser/link sources.
7. Adjust colors and visible fields, drag widgets in the preview, and trigger events using the buttons. Your key never belongs in the OBS browser source URL.

Windows users can also double-click `START_WINDOWS.bat` after installing Node.js. macOS/Linux: `npm start` in Terminal. If port 3210 is unavailable, choose your own: `PORT=3211 npm start` on macOS/Linux, or `$env:PORT=3211; npm start` in PowerShell. Use that port in the browser links.

## Privacy and security

This distribution is a clean-room implementation. It contains no personal player IDs, API keys, tokens, private server addresses, accounts or machine-specific settings. The only configured local address is the standard loopback address `127.0.0.1`. The web server binds exclusively to loopback; it is not intended to be exposed to a LAN or the public internet. The browser sends the API key to the local Node server; Node uses it only in the Authorization header of HTTPS requests to FACEIT. The public state response contains only the displayed profile statistics, not the key or the internal player ID. The app does not intentionally write keys to disk or logs; the operating system/browser may have its own memory, autofill or diagnostic behavior. Trust your local computer and streaming software. Do not expose this service through a tunnel, proxy or port-forward.

This is not a game client modification, does not read game memory, and does not automate gameplay. ACE and clutch alerts require manual triggering; no CS2 game-state integration is included. API stats may be delayed or temporarily unavailable. The live integration uses documented endpoints and is tested with mock responses; a real API key is needed to validate it against FACEIT's live service.

## Development

```sh
npm test
npm start
```

No third-party npm packages are required. See [FACEIT Data API documentation](https://docs.faceit.com/api/data/). Customizations and contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) before reporting issues.

## License

MIT. This is an unofficial community project, not affiliated with or endorsed by FACEIT or Valve. Their names belong to their respective owners. **Made by Faustinas.**
