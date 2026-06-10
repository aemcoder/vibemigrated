export default function decorate(block) {
  const rows = [...block.children];
  block.innerHTML = '';

  // Row 0: eyebrow text
  // Row 1: h2 heading
  // Row 2: description
  // Row 3: CTA link
  // Row 4+: city names (one per row, or comma-separated)

  const inner = document.createElement('div');
  inner.className = 'loc-inner';

  // Copy side
  const copy = document.createElement('div');
  copy.className = 'loc-copy';

  const eyebrow = document.createElement('span');
  eyebrow.className = 'eyebrow-text';
  eyebrow.textContent = rows[0]?.children[0]?.textContent.trim() || '';
  copy.append(eyebrow);

  const h2 = document.createElement('h2');
  h2.textContent = rows[1]?.children[0]?.textContent.trim() || '';
  copy.append(h2);

  const p = document.createElement('p');
  p.textContent = rows[2]?.children[0]?.textContent.trim() || '';
  copy.append(p);

  const ctaLink = rows[3]?.querySelector('a');
  if (ctaLink) {
    ctaLink.className = 'button';
    copy.append(ctaLink);
  }

  inner.append(copy);

  // City grid
  const cityGrid = document.createElement('div');
  cityGrid.className = 'city-grid';

  rows.slice(4).forEach((row) => {
    const text = row.children[0]?.textContent.trim() || '';
    // Support comma-separated cities in one row or one city per row
    const cities = text.includes(',') ? text.split(',') : [text];
    cities.forEach((city) => {
      const c = city.trim();
      if (c) {
        const span = document.createElement('span');
        span.textContent = c;
        cityGrid.append(span);
      }
    });
  });

  inner.append(cityGrid);
  block.append(inner);
}
