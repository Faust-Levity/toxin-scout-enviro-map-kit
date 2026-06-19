# Data Dictionary

The component expects an array of record objects.

| Field | Required | Type | Notes |
| --- | --- | --- | --- |
| `id` | Recommended | string | Stable record identifier from your source system. |
| `name` | Recommended | string | Public-facing record or facility name. |
| `source` | Recommended | string | Data source label, such as `EPA ECHO` or `EPA TRI`. |
| `category` | Recommended | string | Used for marker color. Suggested values: `air`, `cleanup`, `facility`, `water`, `waste`, `other`. |
| `latitude` | Yes | number | Decimal latitude. |
| `longitude` | Yes | number | Decimal longitude. |
| `summary` | Optional | string | Plain-language note. Avoid unsupported health or safety claims. |
| `sourceUrl` | Recommended | URL string | Link to the original public source or source documentation. |
| `updatedAt` | Optional | date string | Date the source record or sample was updated. |

## Safety Notes

- Do not include private user searches, addresses, logs, or analytics in public datasets.
- Keep source links direct and factual.
- Avoid claims such as "safe", "unsafe", "contaminated", or "toxic" unless quoting an official source with context.
- If using real records, preserve source attribution and source update dates.

