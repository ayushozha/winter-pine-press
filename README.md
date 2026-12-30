# Pine Press

Print holiday ornaments with three ink rollers and a tiny brass stamp.

[Open Pine Press](https://winterlabs.srv1165436.hstgr.cloud/pine-press/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/pine-press/watch.html) · [Read the project notes](projects/pine-press/README.md)

[![Pine Press film poster](projects/pine-press/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/pine-press/watch.html)

Built for [Christmas Jam 2026](https://itch.io/jam/sunjean-christmas-jam-2026). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/pine-press/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/pine-press/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py pine-press
```

To test the hosted app and film playback, run `python test/flows.py pine-press --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/pine-press/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/projects/pine-press/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/motion/pine-press) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/pine-press.mp4). The film’s SHA-256 digest is `9eb44c862082ca29b99c0cc0b7386063474f558fd3353557fb35649c5e36b3e3`.
