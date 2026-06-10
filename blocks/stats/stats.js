export default function decorate(block) {
  const rows = [...block.children];
  block.innerHTML = '';

  // Row 0: intro heading | intro description (the "intro" item)
  // Rows 1+: number | label

  const stripe = document.createElement('div');
  stripe.className = 'stats-stripe';
  block.append(stripe);

  const inner = document.createElement('div');
  inner.className = 'stats-inner';

  const grid = document.createElement('div');
  grid.className = 'stats-grid';

  rows.forEach((row, i) => {
    const cols = [...row.children];
    const item = document.createElement('div');
    item.className = 'stats-item';

    if (i === 0) {
      // Intro item
      item.classList.add('stats-intro');
      const h2El = cols[0]?.querySelector('h2') || cols[0];
      const pEl = cols[1];

      const h2 = document.createElement('h2');
      h2.innerHTML = h2El?.innerHTML || h2El?.textContent || '';
      item.append(h2);

      if (pEl) {
        const p = document.createElement('p');
        p.textContent = pEl.textContent.trim();
        item.append(p);
      }
    } else {
      // Stat item
      const num = document.createElement('div');
      num.className = 'stat-num';
      num.textContent = cols[0]?.textContent.trim() || '';
      item.append(num);

      const label = document.createElement('div');
      label.className = 'stat-label';
      label.textContent = cols[1]?.textContent.trim() || '';
      item.append(label);
    }

    grid.append(item);
  });

  inner.append(grid);
  block.append(inner);
}
