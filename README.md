<p align="center"><img src="https://live.openabierto.com/b/demo.svg?style=neon&size=lg" alt="Open · Abierto" height="48"></p>

# Open · Abierto

**Your shop's OPEN sign, live on your website.** Plug the sign into a small smart plug. Switch it on and your website says you're open; switch it off and it says you're closed. No app to remember, no hours to update.

**Su letrero de ABIERTO, en vivo en su sitio web.** Conecte el letrero a un enchufe inteligente. Lo prende y su sitio dice abierto; lo apaga y dice cerrado.

```
 OPEN sign ──▶ smart plug ──▶ live.openabierto.com ──▶ website badge · status page · JSON
 (on / off)    (reads watts)   (one source of truth)
```

Hosted service and sign-up: **[openabierto.com](https://openabierto.com)** (free to start, English and Spanish).

## What's in this repo

| | |
|---|---|
| [`SPEC.md`](SPEC.md) | The two open formats: how a device **reports** open/closed, and how anyone **reads** it (JSON, badge, status page). |
| [`shelly/open-abierto.js`](shelly/open-abierto.js) | The script that runs on a Shelly Gen2+ smart plug (Plus Plug US, Plug US Gen4, Plug S Gen3…). It watches the sign's power draw and reports in. |
| [`EMBEDDING.md`](EMBEDDING.md) | For web designers and developers: where to put the badge on a shop's site, the right embed code, and why it's safe for SEO. |
| [`examples/`](examples) | Ready-to-copy snippets: [curl](examples/curl.md), [a website](examples/website.html), [Home Assistant](examples/home-assistant.yaml). |

The formats are open so that any device can report and any app can read: a Shelly, a Tasmota or ESPHome plug, Home Assistant, a shell script, or a sign with Wi-Fi built in. Your status is yours: the JSON is public and your history can be exported.

## Quick start (Shelly plug)

1. Sign up at [live.openabierto.com/start](https://live.openabierto.com/start) and choose **My OPEN sign + a Shelly smart plug**.
2. The dashboard walks you through it with screenshots: join the plug to your Wi-Fi in the Shelly app, open the plug's own page, **Scripts → Create script**, paste your code (your private link is already filled in), **Save**, **Start**, turn on **Run on startup**.
3. Switch your sign on. The dashboard turns green when the plug checks in, usually within seconds.

## Reading a shop's status

```sh
curl https://live.openabierto.com/api/test-sign
```

```json
{"shop":"Open · Abierto test sign","state":"open","since":"2026-11-30T02:59:18.966Z","source":"sign","stale":false,"heard":"2026-11-30T03:04:18.966Z"}
```

`state` is `open`, `closed` or `unknown`. Full details in [SPEC.md](SPEC.md). (`test-sign` is the live demo: its "sign" is a lamp on a real Shelly plug.)

## Who makes this

One person, building it with an AI coding assistant (Claude). It's early: the formats are a v0 draft. Ideas, bug reports and "it works with my plug" notes are welcome as issues, or at hola@openabierto.com.

## License

MIT for everything in this repo (the formats, the plug script and the examples). The hosted service at openabierto.com is run separately.
