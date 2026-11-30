# Open · Abierto status format, v0 (draft)

Two small HTTP conventions: one for a **device** (a smart plug, a sign, a phone) to report whether a shop is open, and one for **anyone** (a website, a map, an app, an AI assistant) to read that answer. They are deliberately boring: plain URLs and JSON, so a $20 plug, a shell script or a spreadsheet can use them.

This is a draft. Field names can still change before v1; changes will be listed in this file.

The hosted service lives at `https://live.openabierto.com`. In the examples below, `{base}` is that address and `{shop}` is the shop's short name (lowercase letters, digits and dashes, like `corner-bakery`).

---

## 1. Reporting: device → service

```
GET  {base}/hook/{shop}?k={plug-code}&state=on|off[&watts={number}]
POST {base}/hook/{shop}            (same fields as JSON or a form body)
```

| Field | Required | Meaning |
|---|---|---|
| `k` | yes | The shop's **plug code**: a long random secret. Anyone who has it can change the shop's status, so treat it like a password. Send it only over HTTPS. |
| `state` | one of `state` / `watts` | `on` = the shop is open, `off` = closed. Also accepted: `open`/`closed`, `abierto`/`cerrado`, `1`/`0`, `true`/`false`. |
| `watts` | optional | The sign's power draw right now. Stored for history. If `state` is missing, the service decides from `watts` (at or above the shop's threshold, 3 W by default, means open). |

**Answers**

| Status | Body | When |
|---|---|---|
| `200` | `{"ok":true,"changed":true,"state":"open","since":1795979287819}` | Accepted. `changed` is false when the state was already the same (that's a check-in). `since` is when the current state began, in milliseconds. |
| `400` | `{"error":"send watts=<number> or state=on\|off"}` | Neither field made sense. |
| `403` | `{"error":"unknown shop or wrong key"}` | Wrong shop or plug code. |

**Rules a device should follow**

1. **Report changes right away.** For "closed", wait about 10 seconds of darkness first, so a flashing sign doesn't flicker the status.
2. **Check in at least every 5 minutes**, even if nothing changed.
3. If a sign-driven shop hasn't reported for **20 minutes**, the service stops claiming open or closed and answers `unknown` (shown as "Not confirmed"). An old "open" left up all night is worse than no answer.
4. **The sign wins.** A sign report overrides an earlier phone button press at the next check-in.

A new plug code can be made at any time from the shop's dashboard; the old one stops working at once.

## 2. Reading: anyone → service

### JSON

```
GET {base}/api/{shop}
```

```json
{
  "shop": "Open · Abierto test sign",
  "state": "open",
  "since": "2026-11-30T02:59:18.966Z",
  "source": "sign",
  "stale": false,
  "heard": "2026-11-30T03:04:18.966Z"
}
```

| Field | Meaning |
|---|---|
| `shop` | The shop's display name. |
| `state` | `open`, `closed`, or `unknown` (no status yet, or the sign went quiet for 20+ minutes). |
| `since` | When the current state began (ISO 8601, UTC). `null` when `state` is `unknown`. |
| `source` | Where the status came from: `sign` (a device) or `button` (the owner's phone). |
| `stale` | `true` when a sign-driven status is older than 20 minutes (then `state` is `unknown`). |
| `heard` | The last time anything reported in, open or closed. |

Open to every website (`Access-Control-Allow-Origin: *`) and never cached. **Please ask no more than once a minute.** Unknown shop: `404 {"error":"unknown shop"}`.

### Badge (SVG image)

```
GET {base}/b/{shop}.svg[?style=classic|neon|minimal&theme=dark|light&lang=en|es&size=sm|lg&accent=RRGGBB]
```

Defaults: `classic`, `dark`, both languages, `sm`. `size=lg` adds "since 6:02 AM". `accent` replaces the "open" color. `{base}/b/demo.svg?state=open|closed|unknown` draws any style with no shop behind it.

### Status page

```
GET {base}/s/{shop}
```

A small bilingual page that refreshes itself, for an Instagram bio, a door QR code or a text message.

## 3. Privacy

What the service keeps for each shop: its name, its open/closed history (public by nature), the owner's email (for logging in; never shown) and, for devices, the last power reading. Nothing about the shop's customers. Logging in uses emailed one-time codes, and no passwords are stored.
