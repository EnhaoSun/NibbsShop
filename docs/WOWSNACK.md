# WowSnack — Peach Soda / Pop & Play × ASMR

## Design direction (2026-12-17)
Approved cat-mascot concept: cool photoreal tabby with sunglasses, pink headphones and tablet bearing a cat-head mark. Peach Soda palette: cream #FFF4E8, peach #FF947F, strawberry #FA7894, melon #FFD56D, mint #A8DFC3, wine #451520, dark rose #BB2449. No blue or cartoon placeholder artwork in the configured homepage. Photography and the real snack experience lead the design. Header/footer and shared Dawn cards/forms use the same style.

The bundled WebP hero, four category images, four illustrative sample-pack images and campaign image are cropped from the user-approved AI-generated design concept. They are **illustrations of the proposed visual direction, not actual catalog photos**; the hero is a temporary 471×390 crop. Replace with higher-resolution brand photography for launch, and actual supplier/product images for the catalog. No fake product prices, reviews, video views or stock claims. The mascot scene is fictional; do not use unsafe feeding practices in real photography.

## Configure in Shopify
1. Open the GitHub-connected **unpublished** theme preview. Do not publish until real catalog, checkout, delivery and policies are ready.
2. Theme settings → Logo: update wordmark or upload a logo. Colors: the five Peach Soda schemes.
3. Home → Wow · Pop hero: use bundled cat photo or upload a higher-resolution image/video; copy and CTA are editable.
4. Home → Wow · Snack categories: select real collections and category photos; fallback search terms can be changed to catalog terminology.
5. Featured collection: choose the real collection. Native Dawn quick add and variant handling are enabled. The four labelled design samples only show if collection is empty and the sample toggle is enabled. Disable that toggle before launch. They are not clickable or purchasable.
6. Home → Wow · Shop the video: upload real clips and select linked products. The photo previews are explicitly marked as upcoming; turn off sample clips before launch. Actual clips use native controls, muted by default with user-controlled sound. No fake view counts.
7. Home → Wow · New arrivals: set actual collection and campaign image. Default CTA sorts the actual catalog by newest. The supplied fallback photo is illustrative; replace it before launch.
8. Home → Wow · Store information: edit statements based on real delivery and policies; no unverified fast-shipping claim. Footer newsletter and menus remain native.
9. Product page: actual Shopify gallery and media, breadcrumbs, variants, price, quantity, buy buttons, description and related products. Add verified food details through product custom metafields: `taste_notes`, `ingredients`, `allergens`, `net_weight`, `origin`, `storage`, `nutrition` (single/multi-line or rich text as appropriate). Nonempty fields render in the food-information block; ingredients/allergens open by default. This is display only, not a substitute for complete compliant product labeling. Optional `custom.asmr_video` file-reference video or first Shopify-hosted product video powers the separate ASMR section. The section hides for customers if no video exists.
10. Configure store menu, real products, market/currency, translations, inventory, delivery, payment and policies in Shopify admin.

## Development / verification
- `shopify theme check`
- `shopify theme dev --store <your-store>.myshopify.com`
- Test 320 / 375 / 390 / 768 / desktop widths, mobile navigation, gallery, variant switching, cart drawer, actual collection links, empty/populated catalog, sold-out/variant products, video play/pause/unmute, product metafields, translations and theme editor settings.
- Custom sections are English in this pass; translate before launching in Hungarian. Shopify checkout, accounts, apps and payment styling outside the theme remain platform-controlled.
- Current GitHub integration supports code delivery; no direct access to Shopify admin, so actual storefront sync/render and transaction QA must be verified via store preview.

Project direction: [Notion](https://app.notion.com/p/4370151d035181b48227ee8610793955).
