# FACEIT Overlay Studio

A free, open-source CS2 streaming overlay with live FACEIT statistics, customizable widgets and animated events.

**Made by Faustinas.**

## Features

- Live FACEIT ELO and skill level
- Average K/D ratio
- Session wins, losses and ELO change
- Animated ACE, CLUTCH, MATCH WIN and LEVEL UP alerts
- Customizable colors, widget sizes and positions
- Interactive overlay preview
- OBS Browser Source integration
- Offline demo mode
- Lightweight local server with no external npm dependencies

## Requirements

- Node.js 22 or newer
- A FACEIT account
- Your own FACEIT API key for live statistics
- OBS Studio or compatible streaming software

## Installation

1. Download this repository as a ZIP file.
2. Extract the files to your computer.
3. Install Node.js from https://nodejs.org/
4. Open a terminal inside the project folder.
5. Run:

```bash
npm start
```

Windows users can also run `START_WINDOWS.bat`.

6. Open http://127.0.0.1:3210 in your browser.

## FACEIT Configuration

1. Visit https://developers.faceit.com/
2. Sign in to your FACEIT account.
3. Create an application in App Studio.
4. Generate a server-side API key.
5. Open FACEIT Overlay Studio.
6. Enter your FACEIT nickname and API key.
7. Click **Connect player**.

Each user must provide their own API key.

## OBS Configuration

1. Open OBS Studio.
2. Add a new Browser Source.
3. Enter the statistics overlay URL:

```
http://127.0.0.1:3210/overlay
```

4. Set the dimensions to 1920 × 1080.
5. Add another Browser Source for animated events:

```
http://127.0.0.1:3210/events
```

6. Keep FACEIT Overlay Studio running while streaming.

## Customization

The dashboard allows you to:

- Drag widgets around the preview
- Change accent colors
- Adjust widget size
- Enable or disable individual statistics
- Reset session statistics
- Manually trigger animated events
- Simulate match results in demo mode

Live FACEIT statistics are refreshed every 60 seconds.

MATCH WIN and LEVEL UP alerts can trigger automatically.
ACE and CLUTCH alerts are currently triggered manually.

## Privacy and Security

- No preconfigured personal accounts
- No embedded API keys or credentials
- No tracking or analytics
- No external hosting required
- API keys are held in local server memory
- All server operations are restricted to the local computer

Never share your API key or expose the local server publicly.

## Development

Run the automated tests:

```bash
npm test
```

The live FACEIT integration has been tested with simulated API responses. Real API credentials are required to verify live connectivity.

## Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.
3. Implement your changes.
4. Run the tests.
5. Submit a pull request.

Feel free to report bugs or suggest improvements using GitHub Issues.

## License

This project is released under the MIT License.

## Disclaimer

This is an independent community project and is not affiliated with or endorsed by FACEIT or Valve.

---

**Made with passion by Faustinas.**
