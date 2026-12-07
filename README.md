# Vietnam and Thailand, Dec 2026

Trip site for Matthew and Amy, 19 December 2026 to 3 January 2027: Saigon, a bus and one night in Ha Tien, then Phu Quoc, then Bangkok.

- **Trip map**: pick a day, click a numbered dot to see that stop (time, photo, opening hours, cost, booking and TikTok links), then press **Next** or the right arrow key to follow the day in order. Arrows (›) on the map show the direction of travel, with an icon for how you get there (🚶 🚕 🚇 ⛴️ 🛵 ✈️); 🏨 marks the hotel. On a phone the details sit in a sheet you can drag up. A dot with several numbers is a place visited more than once; clicking it again steps through those visits.
- **Budget**: planned spend by category, in Australian dollars, for both travellers.

Links like `#day6/3` open a specific day and stop.

- **Amy's plan / Old plan** (top bar): 19–23 Dec has two versions. Amy's plan is the default: the combined Mekong and Cu Chi tour on the 20th, a relaxed city day on the 21st, and a tentative last Saigon day on the 22nd with the overnight sleeper bus to Ha Tien. The old plan keeps the earlier version (Cu Chi on the 21st, the day bus and a night in Ha Tien on the 22nd). On days 1–5 a "What changed" box lists the differences, and stops that are only in the plan being viewed are tagged. The choice is kept in `?plan=` and on the device.

## Files

- `index.html`, `assets/` – the site (plain HTML, CSS and JavaScript, with Leaflet and OpenStreetMap for the map).
- `data/trip.json` – every day and stop (Amy's plan). Edit this to change the plan. Days 1–5 carry a `changes` list for the comparison, and a `tentative` flag where the day may change.
- `data/trip-old.json`, `data/book-old.json`, `data/budget-old.json` – the old plan, kept for the switch.
- `data/budget.json` – the planned budget items.
- `data/media.json` – TikTok video IDs for each place, keyed by its TikTok tag.
- `data/places.json` – the Google Maps place ID for each real stop, keyed by the stop's `place`. The site loads up to six photos per place from the Places API (New) in the browser. The key in `assets/app.js` is restricted to the github.io domain, so photos don't show when the site runs locally.

The Google Sheet "December 2026 Vietnam" has the same plan and tracks actual spending.

## Run it locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from disk will not load the data.

## Publishing

`.github/workflows/jekyll-gh-pages.yml` deploys the site to GitHub Pages on every push to `main` (Settings → Pages → Source must be **GitHub Actions**).
