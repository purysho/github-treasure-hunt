const CATEGORY_LABELS = {
  ai: "AI",
  "machine-learning": "Machine Learning",
  design: "Design",
  climate: "Climate",
  security: "Security",
  game: "Games",
  education: "Education",
  "developer-tools": "Developer Tools",
  mobile: "Mobile",
  web: "Web",
  "data-science": "Data Science",
};

const STAR_BAND_LABELS = {
  "<100": "Under 100 stars",
  "100..500": "100–500 stars",
  "500..1000": "500–1000 stars",
};

function formatCategory(category) {
  if (CATEGORY_LABELS[category]) return CATEGORY_LABELS[category];

  return category
    .split("-")
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");
}

export function buildFilterSummary(filters = {}) {
  const parts = [];
  const text = filters.text?.trim().replace(/\s+/g, " ");

  if (text) parts.push(`Search: ${text}`);
  if (filters.category) parts.push(formatCategory(filters.category));
  if (filters.starBand) {
    parts.push(STAR_BAND_LABELS[filters.starBand] ?? `Stars: ${filters.starBand}`);
  }
  if (filters.thirtyMin) parts.push("30-minute project recipe");

  return parts.join(" · ");
}
