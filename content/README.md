# Site content

Edit `content/site.content.json`. Every visitor-facing string is `{ "en": "...", "ta": "..." }` unless it is a proper noun, URL, or phone number.

Rules:

- Do not invent projects, stories, social URLs, games, prices, or testimonials.
- Leave arrays empty until the owner confirms the item.
- Keep social `url` as `null` until a verified link exists. The footer hides empty socials.
- Add a game only after its original HTML is placed at `public/games/<slug>/original.html` and listed in `games.items`.
- Stories require `"consent": true` or they will not render.
- Build Your WebApp day 64 stays omitted until the source workbook is confirmed.

Validate by running `npm run build`.
