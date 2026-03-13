export default function decorate(block) {
  // Extract the rows of the block — each row is a social link
  const rows = [...block.children];

  // First row might be heading
  const heading = block.querySelector('h2, h3, h4, h5, h6');
  let headingText = '';
  if (heading) {
    headingText = heading.textContent.trim();
  }

  // Build the social links structure
  const wrapper = document.createElement('div');
  wrapper.className = 'footer-social-links-wrapper';

  if (headingText) {
    const h2 = document.createElement('h2');
    h2.textContent = headingText;
    wrapper.append(h2);
  }

  const linksContainer = document.createElement('div');
  linksContainer.className = 'footer-social-links-items';

  rows.forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    // Column 1: icon image, Column 2: link with label
    const iconCol = cols[0];
    const linkCol = cols[1];

    const img = iconCol.querySelector('img, picture');
    const anchor = linkCol.querySelector('a');
    const labelText = linkCol.textContent.trim();

    if (!labelText && !anchor) return;

    const linkItem = document.createElement('a');
    if (anchor) {
      linkItem.href = anchor.href;
      linkItem.target = '_blank';
      linkItem.rel = 'noopener noreferrer';
    }
    linkItem.className = 'footer-social-link';
    linkItem.setAttribute('aria-label', labelText || 'Social link');

    if (img) {
      const iconWrapper = document.createElement('span');
      iconWrapper.className = 'footer-social-link-icon';
      const clonedImg = img.cloneNode(true);
      iconWrapper.append(clonedImg);
      linkItem.append(iconWrapper);
    }

    const label = document.createElement('span');
    label.className = 'footer-social-link-label';
    label.textContent = anchor ? anchor.textContent.trim() : labelText;
    linkItem.append(label);

    linksContainer.append(linkItem);
  });

  wrapper.append(linksContainer);

  // Clear block and append new structure
  block.textContent = '';
  block.append(wrapper);
}
