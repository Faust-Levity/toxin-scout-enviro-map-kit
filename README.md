# Toxin Scout Enviro Map Kit

A small, static JavaScript map component for showing public environmental record points with source attribution.

Built for [Toxin Scout](https://toxinscout.com/), a public environmental-record search tool for city-level research.

This repository is intentionally limited. It is not the production Toxin Scout application, does not call private APIs, and does not contain user searches, credentials, rankings, or proprietary scoring logic.

## What It Does

- Renders environmental record markers on a Leaflet map.
- Groups records by source category.
- Shows source names, dates, and outbound source URLs.
- Works with static JSON data.
- Ships with a tiny demo dataset and data dictionary.

## Demo

Use any static file server or the GitHub Pages demo:

`https://mattd3080.github.io/toxin-scout-enviro-map-kit/`

For example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## Install

This package has no build step. Use the component directly as an ES module:

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
/>
<script type="module">
  import { createEnviroMap } from "./src/enviro-map-kit.js";

  createEnviroMap({
    container: document.getElementById("map"),
    records: [
      {
        id: "example-1",
        name: "Example public record",
        source: "EPA",
        category: "facility",
        latitude: 29.7604,
        longitude: -95.3698,
        summary: "Example record with source attribution.",
        sourceUrl: "https://www.epa.gov/",
      },
    ],
  });
</script>
```

## Data Format

See [docs/DATA_DICTIONARY.md](docs/DATA_DICTIONARY.md).

## Privacy And Security

- Static data only.
- No cookies.
- No analytics.
- No location collection.
- No server-side code.
- No private Toxin Scout infrastructure.

See [PRIVACY.md](PRIVACY.md) and [SECURITY.md](SECURITY.md).

## What This Is Not

This kit is not a safety, health, or contamination determination tool. It only displays supplied public-record-style data. Users should verify records with the original government sources.

## License

Code is MIT licensed. Demo data is CC0 unless a downstream user replaces it with data that has different source terms.
