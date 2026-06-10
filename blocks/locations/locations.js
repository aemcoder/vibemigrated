/**
 * Locations block
 * Row 0: eyebrow text | (ignored)
 * Row 1: heading | (ignored)
 * Row 2: description | (ignored)
 * Row 3: CTA link | (ignored)
 * Row 4+: city name (one per row)
 */
export default function decorate(block) {
  const rows = [...block.children];
  block.textContent = '';

  const grid = document.createElement('div');
  grid.className = 'loc-grid';

  // Copy side
  const copy = document.createElement('div');
  copy.className = 'loc-copy';

  // Row 0: eyebrow
  if (rows[0]) {
    const eyebrow = document.createElement('span');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = rows[0].textContent.trim();
    copy.append(eyebrow);
  }

  // Row 1: heading
  if (rows[1]) {
    const h2 = rows[1].querySelector('h2, h1, h3');
    if (h2) {
      copy.append(h2);
    } else {
      const heading = document.createElement('h2');
      heading.textContent = rows[1].textContent.trim();
      copy.append(heading);
    }
  }

  // Row 2: description
  if (rows[2]) {
    const p = document.createElement('p');
    p.textContent = rows[2].textContent.trim();
    copy.append(p);
  }

  // Row 3: CTA link
  if (rows[3]) {
    const links = rows[3].querySelectorAll('a');
    links.forEach((a) => {
      if (!a.classList.contains('button')) a.classList.add('button', 'primary');
      copy.append(a);
    });
  }

  grid.append(copy);

  // City grid
  const cityGrid = document.createElement('div');
  cityGrid.className = 'city-grid';

  for (let i = 4; i < rows.length; i += 1) {
    const text = rows[i].textContent.trim();
    if (text) {
      const chip = document.createElement('span');
      chip.className = 'city-chip';
      chip.textContent = text;
      cityGrid.append(chip);
    }
  }

  grid.append(cityGrid);
  block.append(grid);
}
