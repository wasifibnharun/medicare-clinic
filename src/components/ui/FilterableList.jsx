// [REQ-6] Render prop reused by both the doctor list and the appointment list
export function FilterableList({ items, renderItem, emptyState }) {
  if (!items.length) {
    return emptyState;
  }

  return items.map((item) => renderItem(item));
}