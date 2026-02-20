export default function decorate(block) {
  const cellNames = ['quote', 'presentations', 'pipeline', 'cell-therapy', 'discovery', 'sustainability', 'media'];
  const rows = [...block.children];

  rows.forEach((row, i) => {
    const name = cellNames[i] || `item-${i}`;
    row.classList.add('cell', `cell--${name}`);

    // Get content wrapper (first child div)
    const col = row.firstElementChild;
    if (col) {
      col.classList.add('cell-body');
    }

    // Move <picture> into a background wrapper
    const picture = row.querySelector('picture');
    if (picture) {
      const bgDiv = document.createElement('div');
      bgDiv.classList.add('cell-bg');
      bgDiv.appendChild(picture);
      row.prepend(bgDiv);
    }

    // Cell 0: add decorative quote marks before blockquote
    if (i === 0) {
      const bq = row.querySelector('blockquote');
      if (bq) {
        const icon = document.createElement('span');
        icon.classList.add('quote-mark');
        icon.setAttribute('aria-hidden', 'true');
        bq.parentNode.insertBefore(icon, bq);
      }
    }
  });
}
