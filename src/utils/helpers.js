// Статуси книги на полиці
export const STATUSES = [
  { value: "planned", label: "В планах" },
  { value: "reading", label: "Читаю" },
  { value: "done", label: "Прочитано" },
];

export function getStatusLabel(value) {
  const status = STATUSES.find((s) => s.value === value);
  return status ? status.label : "";
}

// Посилання на обкладинку (size: "S", "M" або "L")
export function getCoverUrl(coverId, size) {
  return "https://covers.openlibrary.org/b/id/" + coverId + "-" + size + ".jpg";
}
