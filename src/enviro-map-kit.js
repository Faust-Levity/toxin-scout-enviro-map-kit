const DEFAULT_CENTER = [39.8283, -98.5795];
const CATEGORY_COLORS = {
  air: "#0f766e",
  cleanup: "#b45309",
  facility: "#2563eb",
  water: "#0369a1",
  waste: "#7c3aed",
  other: "#374151",
};

export function createEnviroMap(options) {
  if (!options || !options.container) {
    throw new Error("createEnviroMap requires a container element.");
  }

  if (!globalThis.L) {
    throw new Error("Leaflet must be loaded before createEnviroMap runs.");
  }

  const records = normalizeRecords(options.records ?? []);
  const center = options.center ?? deriveCenter(records) ?? DEFAULT_CENTER;
  const zoom = options.zoom ?? (records.length ? 10 : 4);

  const map = L.map(options.container, {
    scrollWheelZoom: options.scrollWheelZoom ?? false,
  }).setView(center, zoom);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(map);

  const markerGroup = L.featureGroup().addTo(map);

  for (const record of records) {
    const marker = L.circleMarker([record.latitude, record.longitude], {
      radius: 8,
      color: colorForCategory(record.category),
      fillColor: colorForCategory(record.category),
      fillOpacity: 0.75,
      weight: 2,
    });

    marker.bindPopup(renderPopup(record), {
      maxWidth: 320,
    });
    marker.addTo(markerGroup);

    const element = marker.getElement();
    if (element) {
      element.setAttribute("tabindex", "0");
      element.setAttribute("role", "button");
      element.setAttribute("aria-label", `Environmental record: ${record.name} from ${record.source}`);

      element.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          marker.openPopup();
        };
      });
    };
  };

  if (records.length > 1) {
    map.fitBounds(markerGroup.getBounds().pad(0.2));
  }

  return {
    map,
    records,
    destroy() {
      map.remove();
    },
  };
}

export function normalizeRecords(records) {
  return records
    .filter((record) => Number.isFinite(Number(record.latitude)) && Number.isFinite(Number(record.longitude)))
    .map((record) => ({
      id: String(record.id ?? ""),
      name: String(record.name ?? "Unnamed public record"),
      source: String(record.source ?? "Unknown source"),
      category: String(record.category ?? "other").toLowerCase(),
      latitude: Number(record.latitude),
      longitude: Number(record.longitude),
      summary: String(record.summary ?? ""),
      sourceUrl: String(record.sourceUrl ?? ""),
      updatedAt: record.updatedAt ? String(record.updatedAt) : null,
    }));
}

function deriveCenter(records) {
  if (!records.length) return null;

  const totals = records.reduce(
    (acc, record) => {
      acc.latitude += record.latitude;
      acc.longitude += record.longitude;
      return acc;
    },
    { latitude: 0, longitude: 0 }
  );

  return [totals.latitude / records.length, totals.longitude / records.length];
}

function colorForCategory(category) {
  return CATEGORY_COLORS[category] ?? CATEGORY_COLORS.other;
}

function renderPopup(record) {
  const sourceLink = record.sourceUrl
    ? `<p><a href="${escapeAttribute(record.sourceUrl)}" target="_blank" rel="noopener noreferrer">View original source</a></p>`
    : "";
  const updated = record.updatedAt ? `<p><strong>Data date:</strong> ${escapeHtml(record.updatedAt)}</p>` : "";

  return `
    <article class="enviro-map-popup">
      <h2>${escapeHtml(record.name)}</h2>
      <p><strong>Source:</strong> ${escapeHtml(record.source)}</p>
      <p><strong>Category:</strong> ${escapeHtml(record.category)}</p>
      ${record.summary ? `<p>${escapeHtml(record.summary)}</p>` : ""}
      ${updated}
      ${sourceLink}
    </article>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  const url = String(value).trim();
  if (!/^https?:\/\//i.test(url)) return "#";
  return escapeHtml(url);
}
