export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row, index) => {
    row.classList.add(`content-grid-item-${index}`);

    // Check if this row has an image — if so, mark as image card
    const img = row.querySelector('picture');
    const cells = [...row.children];

    if (img && cells.length === 2) {
      // Image + text overlay card
      row.classList.add('content-grid-card');
      cells[0].classList.add('content-grid-card-image');
      cells[1].classList.add('content-grid-card-body');
    } else if (!img && cells.length === 1) {
      // Stats/text-only card (item 2: "197 projects")
      row.classList.add('content-grid-stats');
      cells[0].classList.add('content-grid-stats-body');
    }

    // Item 0 (CEO quote) gets special treatment
    if (index === 0) {
      row.classList.add('content-grid-quote');
    }
  });
}
