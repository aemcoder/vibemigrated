export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // Detect CTA row (last row, contains em > a pattern)
  let ctaRow = null;
  const lastRow = rows[rows.length - 1];
  if (lastRow && lastRow.querySelector('em a')) {
    ctaRow = lastRow;
    ctaRow.classList.add('insights-cards-cta');
  }

  // Card rows (exclude CTA)
  const cardRows = ctaRow ? rows.slice(0, -1) : rows;

  if (cardRows.length === 0) return;

  // First card is the featured card
  const featuredCard = cardRows[0];
  featuredCard.classList.add('insights-cards-featured');

  // Remaining cards are compact side cards
  const sideContainer = document.createElement('div');
  sideContainer.classList.add('insights-cards-side');

  cardRows.slice(1).forEach((row) => {
    row.classList.add('insights-cards-compact');
    sideContainer.append(row);
  });

  // Build layout: featured left, side cards right
  const layout = document.createElement('div');
  layout.classList.add('insights-cards-layout');
  layout.append(featuredCard);
  layout.append(sideContainer);
  block.prepend(layout);
}
