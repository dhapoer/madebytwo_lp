# madebytwo — photography agency landing page

SvelteKit landing page. Portfolio is pulled from a Pinterest board at build
time; without credentials it shows bundled sample images.

## Develop
```bash
npm install
npm run dev
```

## Go live with your real Pinterest board
1. Create a Pinterest developer app at https://developers.pinterest.com → get App ID + secret.
2. Generate an access token with `boards:read` and `pins:read` scopes.
3. Copy `.env.example` to `.env` and fill in all four values.
4. Find your board ID:
   ```bash
   node --env-file=.env --experimental-strip-types scripts/list-boards.ts
   ```
   Put the printed ID into `PINTEREST_BOARD_ID` in `.env`.
5. `npm run build` — the portfolio now uses your live board.

## Edit the copy
All text, pricing, WhatsApp number, and social links live in
`src/lib/content.ts`. Edit that one file.
