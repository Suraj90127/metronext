# Metro network data builder

`src/lib/metro/data.js` is **generated** — do not edit it by hand. Edit these sources and rebuild.

| File | What it holds |
|---|---|
| `services.cjs` | Hand-checked source of truth: lines, colours, train services (station order, branches, Pink ring, loops), walkways, transfer times, aliases / renamed stations. |
| `line-rows.cjs` → `rows.json` | Station rows (English + Hindi names) parsed from Wikipedia line tables (`wiki_*.json`, Firecrawl output). |
| `station-urls.cjs` → `station_urls.json` | Wikipedia page URL for each station. |
| `scrape-stations.cjs` | Scrapes each station page through Aident Firecrawl (sequential) and caches platform/coordinate lines in `stations/`. |
| `build.cjs` | Combines everything, resolves platform numbers per direction, writes `data.js`, `platform_report.txt` and `unresolved.txt`. |

## Rebuild

```bash
cd scripts/metro-data
node scrape-stations.cjs            # only when station pages need refreshing (needs the aident CLI)
node build.cjs ../../src/lib/metro/data.js
cd ../.. && npm test
```

When a line opens or a station is renamed, update `services.cjs` first (and bump `version` there), then rebuild and run the tests.
