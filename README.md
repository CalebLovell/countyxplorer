# CountyXplorer

Compare every U.S. county by population, median age, temperature, home value, rent and
political lean, or set targets and find the counties that match best.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | Does |
| --- | --- |
| `npm run dev` | dev server on port 3000 |
| `npm run build` | production build (Vercel output; set `NITRO_PRESET` for another host) |
| `npm run clean` | Biome fix + typecheck |
| `npm test` | unit tests |
| `npm run test:e2e` | Playwright against the dev server |

See `DESIGN.md` for how the page is put together.
