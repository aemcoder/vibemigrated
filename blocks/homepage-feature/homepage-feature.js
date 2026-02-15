export default function decorate(block) {
  const rows = [...block.children];
  // Row 0: quote row (image col + text col with blockquote)
  // Rows 1-4: card rows (image col + text col, or text-only)

  const quoteRow = rows[0];
  const cardRows = rows.slice(1);

  // Build quote element
  const quoteEl = document.createElement('div');
  quoteEl.className = 'hp-quote';
  const quoteCols = [...quoteRow.children];
  const imgCol = quoteCols.find((c) => c.querySelector('picture'));
  const txtCol = quoteCols.find((c) => c.querySelector('blockquote'));
  if (imgCol) {
    imgCol.classList.add('hp-quote-image');
    quoteEl.appendChild(imgCol);
  }
  if (txtCol) {
    txtCol.classList.add('hp-quote-content');
    const bq = txtCol.querySelector('blockquote');
    if (bq) bq.classList.add('hp-quote-text');
    const em = txtCol.querySelector('em');
    if (em) {
      const p = em.closest('p');
      if (p) p.classList.add('hp-quote-cite');
    }
    const cta = txtCol.querySelector('a');
    if (cta && !cta.closest('blockquote')) cta.classList.add('hp-quote-cta');
    quoteEl.appendChild(txtCol);
  }

  // Build card elements
  const cards = cardRows.map((row, i) => {
    const card = document.createElement('div');
    card.className = `hp-card hp-card-${i + 1}`;

    const cols = [...row.children];
    if (cols.some((c) => c.querySelector('strong') && !c.querySelector('picture'))) {
      card.classList.add('hp-card-stat');
    }

    cols.forEach((col) => {
      if (col.querySelector('picture')) {
        col.classList.add('hp-card-image');
      } else {
        col.classList.add('hp-card-body');
      }
      card.appendChild(col);
    });

    return card;
  });

  // Clear block using DOM methods
  while (block.firstChild) block.removeChild(block.firstChild);

  // Assemble grid: quote top-left, featured card top-right, rest bottom
  block.appendChild(quoteEl);

  if (cards[0]) {
    cards[0].classList.add('hp-card-featured');
    block.appendChild(cards[0]);
  }

  const bottomRow = document.createElement('div');
  bottomRow.className = 'hp-bottom-cards';
  cards.slice(1).forEach((c) => bottomRow.appendChild(c));
  block.appendChild(bottomRow);
}
