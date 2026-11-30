# Putting the live badge on a shop's website

For web designers and developers adding Open · Abierto to a shop's site. The shop owner copies the code from their dashboard (**Your website** tab); this page explains where it works best and why it won't hurt the site in search.

## The code

```html
<a href="https://live.openabierto.com/s/YOUR-SHOP" rel="nofollow noopener" target="_blank">
  <img src="https://live.openabierto.com/b/YOUR-SHOP.svg?theme=light&size=lg"
       alt="Your Shop: live status (open or closed)" height="48" decoding="async">
</a>
```

- **Keep `rel="nofollow"`.** The same link on many sites looks like a link scheme to search engines; `nofollow` tells them it's a widget, not an endorsement. It protects the shop's site (and ours).
- **Keep the `alt` neutral** ("live status", not "open"): the image changes, the alt text doesn't, so it must be true when the shop is closed too.
- **Set the height, not the width.** The classic badge's width changes with the words ("Open now" vs "Closed · Cerrado"); a fixed height keeps the layout from jumping. Sign styles (`hanging`, `flip`, `oval`) are larger: use `height="110"` or so.
- **Don't add `loading="lazy"`** if the badge is in the header or near the top: it should show immediately. Lower on the page, lazy is fine.
- Options (`style`, `theme`, `lang`, `size`, `accent`) are in [SPEC.md](SPEC.md). Pick them in the dashboard and copy the result.

## Where to put it

Best places, most useful first:

1. **Next to the hours, address or phone number** (header, "Visit us", contact page). That's where people look before they drive over.
2. **Site header**, small (`size=sm`), for shops whose hours change a lot (bakeries that sell out, food trucks, seasonal stands).
3. **Order / menu page**, so people don't order for pickup when the shop is closed.
4. **Footer**, next to the posted hours. Fine as a second spot; easy to miss as the only one.

Avoid:

- **Inside a heading** (`<h1>`, `<h2>`): headings should be text.
- **As the only place the hours appear.** Keep the regular posted hours as text on the page; the badge adds "right now" on top of them.
- **Inside a carousel, popup or cookie banner**: people miss it, and some block it.

No website? The owner can use the **status link** (`live.openabierto.com/s/YOUR-SHOP`) in the Instagram or Facebook bio, a Linktree, texts, and the **door QR code**. The profile itself never changes; the link shows the live status when someone taps it.

## Search engines (SEO)

Short version: the badge is safe and light. It won't change how the shop's site ranks, for better or worse.

- **No ranking impact from our link**: it's `nofollow` (above).
- **No duplicate content**: the status pages (`/s/…`) and the badge images send `noindex`, so they never compete with the shop's own site in search results.
- **Fast**: one small SVG image (about 1 KB for the classic, neon and minimal badges; 7–22 KB for sign styles, which carry their own lettering), no JavaScript, no cookies, no trackers. It can't block the page from rendering.
- **Keep the real hours in text and in structured data.** Search engines read the shop's hours from the page text, `LocalBusiness` / `openingHours` schema and the Google Business Profile, never from an image. The badge doesn't replace those; keep them accurate, and use Google's *special hours* for holidays.
- **Want the status readable as text?** Use the JSON API instead of the image ([examples/website.html](examples/website.html)): `GET https://live.openabierto.com/api/YOUR-SHOP`. Please call it no more than once a minute per visitor.

## Accessibility

- The `alt` text above is read by screen readers; keep it neutral and include the shop name.
- The badge has enough contrast on light and dark sites (`theme=light` / `theme=dark`). Pick the theme that matches the background it sits on.
- The link opens the live status page, which states the status in words in English and Spanish.
