export default function decorate(block) {
  const rows = [...block.children];
  block.innerHTML = '';

  // Row 0: kicker text
  // Row 1: h2 heading
  // Row 2: description
  // Row 3: primary CTA link | secondary CTA link
  // Row 4: image 1 (large)
  // Row 5: image 2 (small)
  // Row 6: badge number | badge text

  const inner = document.createElement('div');
  inner.className = 'sg-inner';

  const grid = document.createElement('div');
  grid.className = 'sg-grid';

  // Copy side
  const copy = document.createElement('div');
  copy.className = 'sg-copy';

  const kicker = document.createElement('span');
  kicker.className = 'kicker';
  kicker.textContent = rows[0]?.children[0]?.textContent.trim() || '';
  copy.append(kicker);

  const h2 = document.createElement('h2');
  h2.textContent = rows[1]?.children[0]?.textContent.trim() || '';
  copy.append(h2);

  const p = document.createElement('p');
  p.textContent = rows[2]?.children[0]?.textContent.trim() || '';
  copy.append(p);

  const ctaRow = rows[3];
  if (ctaRow) {
    const ctaDiv = document.createElement('div');
    ctaDiv.className = 'cta-row';
    const links = ctaRow.querySelectorAll('a');
    links.forEach((link, i) => {
      link.className = i === 0 ? 'button' : 'button secondary';
      ctaDiv.append(link);
    });
    copy.append(ctaDiv);
  }

  grid.append(copy);

  // Gallery side
  const gallery = document.createElement('div');
  gallery.className = 'sg-gallery';

  const pic1 = rows[4]?.querySelector('picture');
  if (pic1) {
    pic1.classList.add('sg-pic-1');
    gallery.append(pic1);
  }

  const pic2 = rows[5]?.querySelector('picture');
  if (pic2) {
    pic2.classList.add('sg-pic-2');
    gallery.append(pic2);
  }

  const badgeRow = rows[6];
  if (badgeRow) {
    const badge = document.createElement('div');
    badge.className = 'sg-badge';
    const bNum = document.createElement('b');
    bNum.textContent = badgeRow.children[0]?.textContent.trim() || '';
    const bText = document.createElement('span');
    bText.textContent = badgeRow.children[1]?.textContent.trim() || '';
    badge.append(bNum, bText);
    gallery.append(badge);
  }

  grid.append(gallery);
  inner.append(grid);
  block.append(inner);
}
