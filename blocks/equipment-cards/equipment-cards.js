export default function decorate(block) {
  const rows = [...block.children];
  block.innerHTML = '';

  // Parse header info from first few rows
  // Row structure:
  // Row 0: kicker text | view-all link
  // Row 1: h2 heading
  // Row 2: description text
  // Row 3: footer CTA link
  // Rows 4+: card data — image | badge | title | hours | location | price

  const kickerRow = rows[0];
  const headingRow = rows[1];
  const descRow = rows[2];
  const footerRow = rows[3];
  const cardRows = rows.slice(4);

  const inner = document.createElement('div');
  inner.className = 'ec-inner';

  // Section header
  const secHead = document.createElement('div');
  secHead.className = 'sec-head';

  const leftHead = document.createElement('div');
  const kicker = document.createElement('span');
  kicker.className = 'kicker';
  kicker.textContent = kickerRow?.children[0]?.textContent.trim() || '';
  leftHead.append(kicker);

  const h2 = document.createElement('h2');
  h2.textContent = headingRow?.children[0]?.textContent.trim() || '';
  leftHead.append(h2);

  const desc = document.createElement('p');
  desc.textContent = descRow?.children[0]?.textContent.trim() || '';
  leftHead.append(desc);

  secHead.append(leftHead);

  // View all link
  const viewAllLink = kickerRow?.children[1]?.querySelector('a');
  if (viewAllLink) {
    viewAllLink.className = 'view-all';
    secHead.append(viewAllLink);
  }

  inner.append(secHead);

  // Cards grid
  const grid = document.createElement('ul');
  grid.className = 'card-grid';

  cardRows.forEach((row) => {
    const cols = [...row.children];
    // col 0: image, col 1: badge, col 2: title, col 3: hours, col 4: location, col 5: price
    const li = document.createElement('li');

    const imageDiv = document.createElement('div');
    imageDiv.className = 'card-image';
    const pic = cols[0]?.querySelector('picture');
    if (pic) imageDiv.append(pic);
    const badgeText = cols[1]?.textContent.trim();
    if (badgeText) {
      const badge = document.createElement('span');
      badge.className = 'card-badge';
      badge.textContent = badgeText;
      imageDiv.append(badge);
    }
    li.append(imageDiv);

    const body = document.createElement('div');
    body.className = 'card-body';

    const h3 = document.createElement('h3');
    h3.textContent = cols[2]?.textContent.trim() || '';
    body.append(h3);

    const specs = document.createElement('div');
    specs.className = 'card-specs';
    const hours = cols[3]?.textContent.trim();
    const location = cols[4]?.textContent.trim();
    if (hours) {
      const span = document.createElement('span');
      span.textContent = `${hours} hrs`;
      specs.append(span);
    }
    if (location) {
      const span = document.createElement('span');
      span.textContent = location;
      specs.append(span);
    }
    body.append(specs);

    const foot = document.createElement('div');
    foot.className = 'card-foot';
    const priceDiv = document.createElement('div');
    priceDiv.className = 'card-price';
    priceDiv.innerHTML = `${cols[5]?.textContent.trim() || ''}<small>Or finance available</small>`;
    foot.append(priceDiv);

    const viewSpan = document.createElement('span');
    viewSpan.className = 'card-view';
    viewSpan.textContent = 'Details \u2192';
    foot.append(viewSpan);

    body.append(foot);
    li.append(body);
    grid.append(li);
  });

  inner.append(grid);

  // Footer CTA
  const footLink = footerRow?.querySelector('a');
  if (footLink) {
    const ecFoot = document.createElement('div');
    ecFoot.className = 'ec-foot';
    footLink.className = 'button';
    ecFoot.append(footLink);
    inner.append(ecFoot);
  }

  block.append(inner);
}
