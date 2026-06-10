export default function decorate(block) {
  const rows = [...block.children];
  block.innerHTML = '';

  // Row 0: background image
  // Row 1: ribbon-tag | ribbon-body with link
  // Row 2: heading (h1)
  // Row 3: description
  // Row 4: primary CTA link | secondary CTA link

  const pictureEl = rows[0]?.querySelector('picture');
  const ribbonTag = rows[1]?.children[0]?.textContent.trim();
  const ribbonBody = rows[1]?.children[1];
  const heading = rows[2]?.querySelector('h1') || rows[2]?.children[0];
  const description = rows[3]?.children[0];
  const ctaRow = rows[4];

  // Background image wrapper
  if (pictureEl) {
    const picWrapper = document.createElement('div');
    picWrapper.className = 'hero-picture-wrapper';
    picWrapper.append(pictureEl);
    block.append(picWrapper);
  }

  // Content area
  const content = document.createElement('div');
  content.className = 'hero-content';

  // Promo ribbon
  if (ribbonTag && ribbonBody) {
    const ribbon = document.createElement('div');
    ribbon.className = 'promo-ribbon';

    const tag = document.createElement('span');
    tag.className = 'ribbon-tag';
    tag.textContent = ribbonTag;
    ribbon.append(tag);

    const body = document.createElement('span');
    body.className = 'ribbon-body';
    body.innerHTML = ribbonBody.innerHTML;
    ribbon.append(body);

    content.append(ribbon);
  }

  // h1 heading
  if (heading) {
    const h1 = document.createElement('h1');
    h1.innerHTML = heading.innerHTML || heading.textContent;
    content.append(h1);
  }

  // Description
  if (description) {
    const desc = document.createElement('p');
    desc.className = 'hero-description';
    desc.innerHTML = description.innerHTML || description.textContent;
    content.append(desc);
  }

  // CTAs
  if (ctaRow) {
    const ctaDiv = document.createElement('div');
    ctaDiv.className = 'cta-row';
    const links = ctaRow.querySelectorAll('a');
    links.forEach((link, i) => {
      link.className = i === 0 ? 'button' : 'button secondary';
      ctaDiv.append(link);
    });
    content.append(ctaDiv);
  }

  block.append(content);
}
