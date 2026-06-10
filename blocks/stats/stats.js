/**
 * Stats block
 * Row 0: intro heading (col0 = h2, col1 = description)
 * Row 1+: stat number | stat label
 */
export default function decorate(block) {
  const rows = [...block.children];
  block.textContent = '';

  // hazard stripe
  const stripe = document.createElement('div');
  stripe.className = 'stats-stripe';
  block.append(stripe);

  // grid container
  const grid = document.createElement('div');
  grid.className = 'stats-grid';

  rows.forEach((row, i) => {
    const cols = [...row.children];
    const item = document.createElement('div');
    item.className = 'stats-item';

    if (i === 0) {
      // Intro item
      item.classList.add('intro');
      const h2 = cols[0].querySelector('h2') || cols[0].querySelector('h1, h3');
      if (h2) item.append(h2);
      else {
        const heading = document.createElement('h2');
        heading.innerHTML = cols[0].innerHTML;
        item.append(heading);
      }
      if (cols[1]) {
        const p = document.createElement('p');
        p.textContent = cols[1].textContent.trim();
        item.append(p);
      }
    } else {
      // Stat item
      const num = document.createElement('div');
      num.className = 'stat-num';
      num.textContent = cols[0] ? cols[0].textContent.trim() : '';
      const label = document.createElement('div');
      label.className = 'stat-label';
      label.textContent = cols[1] ? cols[1].textContent.trim() : '';
      item.append(num, label);
    }

    grid.append(item);
  });

  block.append(grid);
}
