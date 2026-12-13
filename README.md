# Ardem Jewellery

Turkish catalogue site for Ardem Jewellery: 55 pieces (rings, earrings, necklaces, wedding bands, a bracelet) with real product photos. No prices and no checkout by design; every "ask" button opens WhatsApp with the piece's name and code already typed.

Static site with no build step and no dependencies.

## Structure

```
index.html        shell: header, footer, floating WhatsApp button
css/site.css      colours, type and all styles (black, gold #d2ab74, ivory; Cormorant Garamond + Jost)
js/site.js        SITE settings (WhatsApp number, address, hours, Instagram), hash router, page templates
js/products.js    the catalogue, cleaned by hand from the Drive spec sheets
img/p/            product photos, <code>-<n>.webp (converted from the Drive HEIC/PNG/JPG files, max 1200px)
img/              logo, monogram, favicon, signature earring photo
tests/check.mjs   catalogue self-check: node tests/check.mjs
```

Pages: `#/` home, `#/koleksiyon/<yuzukler|kupeler|kolyeler|alyanslar|bilezikler>`, `#/urun/<CODE>`, `#/hakkimizda`, `#/iletisim`.

## Filling in business details

Edit `SITE` at the top of `js/site.js`. Until a value is set, the site shows a highlighted placeholder such as `[ADRESİNİZ]`. With `whatsapp` empty, WhatsApp opens with the message typed and asks the visitor to choose a contact, so set the number before going live. The brand story on the Hakkımızda page is a placeholder in `about()`.

## Adding a product

Add a `P(...)` line to `js/products.js`, put its photos in `img/p/` as `<code lowercase>-1.webp`, `-2.webp`, ... and set the last argument to the photo count. Run `node tests/check.mjs`.

## Run locally

```
python3 -m http.server 8000   # then open http://localhost:8000
```

## Releasing changes

Files are not content-hashed. When you change JS or CSS, bump the `?v=` tag on the imports (all `js/*.js` files and `index.html`):

```
sed -i -E "s/\?v=[0-9a-z]+/?v=NEW_TAG/g" index.html js/*.js
```

When an image changes, give it a new file name.
