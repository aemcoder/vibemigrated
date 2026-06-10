export default function decorate(block) {
  const rows = [...block.children];
  block.innerHTML = '';

  // Row 0: kicker | view-all link
  // Row 1: h2 heading
  // Rows 2+: offer cards — image | tag | title | link

  const inner = document.createElement('div');
  inner.className = 'offers-inner';

  // Section header
  const secHead = document.createElement('div');
  secHead.className = 'sec-head';

  const leftHead = document.createElement('div');
  const kicker = document.createElement('span');
  kicker.className = 'kicker';
  kicker.textContent = rows[0]?.children[0]?.textContent.trim() || '';
  leftHead.append(kicker);

  const h2 = document.createElement('h2');
  h2.textContent = rows[1]?.children[0]?.textContent.trim() || '';
  leftHead.append(h2);

  secHead.append(leftHead);

  const viewAllLink = rows[0]?.children[1]?.querySelector('a');
  if (viewAllLink) {
    viewAllLink.className = 'view-all';
    secHead.append(viewAllLink);
  }

  inner.append(secHead);

  // Offer grid
  const grid = document.createElement('ul');
  grid.className = 'offer-grid';

  rows.slice(2).forEach((row) => {
    const cols = [...row.children];
    const li = document.createElement('li');

    // Image
    const imgDiv = document.createElement('div');
    imgDiv.className = 'offer-image';
    const pic = cols[0]?.querySelector('picture');
    if (pic) imgDiv.append(pic);
    li.append(imgDiv);

    // Overlay
    const overlay = document.createElement('div');
    overlay.className = 'offer-overlay';
    li.append(overlay);

    // Content
    const content = document.createElement('div');
    content.className = 'offer-content';

    const tag = document.createElement('span');
    tag.className = 'offer-tag';
    tag.textContent = cols[1]?.textContent.trim() || '';
    content.append(tag);

    const h3 = document.createElement('h3');
    h3.textContent = cols[2]?.textContent.trim() || '';
    content.append(h3);

    const more = document.createElement('span');
    more.className = 'offer-more';
    more.textContent = 'View offer \u2192';
    content.append(more);

    li.append(content);
    grid.append(li);
  });

  inner.append(grid);
  block.append(inner);
}
