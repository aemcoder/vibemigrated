/**
 * Service Gallery block
 * Row 0: eyebrow text | (ignored)
 * Row 1: h2 heading | (ignored)
 * Row 2: description paragraph | (ignored)
 * Row 3: CTA button link(s) | (ignored)
 * Row 4: gallery image 1 | gallery image 2
 * Row 5: badge number | badge label
 */
export default function decorate(block) {
  const rows = [...block.children];
  block.textContent = '';

  const grid = document.createElement('div');
  grid.className = 'sg-grid';

  // Copy side
  const copy = document.createElement('div');
  copy.className = 'sg-copy';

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

  // Row 2: paragraph
  if (rows[2]) {
    const p = document.createElement('p');
    p.textContent = rows[2].textContent.trim();
    copy.append(p);
  }

  // Row 3: CTA buttons
  if (rows[3]) {
    const ctaRow = document.createElement('div');
    ctaRow.className = 'cta-row';
    const links = rows[3].querySelectorAll('a');
    links.forEach((a) => {
      if (!a.classList.contains('button')) a.classList.add('button');
      ctaRow.append(a);
    });
    if (ctaRow.children.length > 0) copy.append(ctaRow);
  }

  grid.append(copy);

  // Gallery side
  const gallery = document.createElement('div');
  gallery.className = 'sg-gallery';

  // Row 4: images
  if (rows[4]) {
    const pics = rows[4].querySelectorAll('picture');
    pics.forEach((pic) => gallery.append(pic));
  }

  // Row 5: badge
  if (rows[5]) {
    const cols = [...rows[5].children];
    const badge = document.createElement('div');
    badge.className = 'sg-badge';
    const strong = document.createElement('strong');
    strong.textContent = cols[0] ? cols[0].textContent.trim() : '';
    const span = document.createElement('span');
    span.textContent = cols[1] ? cols[1].textContent.trim() : '';
    badge.append(strong, span);
    gallery.append(badge);
  }

  grid.append(gallery);
  block.append(grid);
}
