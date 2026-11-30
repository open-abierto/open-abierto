# curl examples

Replace `YOUR-SHOP` with your shop's short name and `YOUR-PLUG-CODE` with the plug code from your dashboard (**Setup → Show my plug code**). Keep the plug code private.

## Report

```sh
# Open
curl "https://live.openabierto.com/hook/YOUR-SHOP?k=YOUR-PLUG-CODE&state=on"

# Closed
curl "https://live.openabierto.com/hook/YOUR-SHOP?k=YOUR-PLUG-CODE&state=off"

# Let the service decide from the sign's power draw (3 W or more = open)
curl "https://live.openabierto.com/hook/YOUR-SHOP?k=YOUR-PLUG-CODE&watts=11.8"

# Same thing as a JSON POST
curl -X POST "https://live.openabierto.com/hook/YOUR-SHOP" \
  -H "content-type: application/json" \
  -d '{"k":"YOUR-PLUG-CODE","state":"on"}'
```

A device that reports this way should check in at least every 5 minutes. After 20 quiet minutes the status shows as "not confirmed".

## Read

```sh
curl https://live.openabierto.com/api/YOUR-SHOP
```

Badge for a website or a README:

```html
<a href="https://live.openabierto.com/s/YOUR-SHOP" rel="nofollow noopener" target="_blank">
  <img src="https://live.openabierto.com/b/YOUR-SHOP.svg?theme=light&size=lg" alt="Your Shop: live status (open or closed)" height="48" decoding="async">
</a>
```
