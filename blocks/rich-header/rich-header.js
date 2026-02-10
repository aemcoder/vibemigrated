/**
 * Rich Header Block
 * Displays a full-width hero section with background image, heading, tagline, and CTA
 * Migrated from: https://www.astrazeneca.com/
 */
export default function decorate(block) {
  // Get the rows from the block
  const rows = [...block.children];

  // Expected structure:
  // Row 1: Background image
  // Row 2: Heading
  // Row 3: Tagline (optional)
  // Row 4: CTA link (optional)

  let backgroundImage = null;
  let heading = null;
  let tagline = null;
  let ctaLink = null;

  rows.forEach((row, index) => {
    const cells = [...row.children];
    const content = cells[0];

    if (!content) return;

    // First row with picture is the background
    const picture = content.querySelector('picture');
    if (picture && !backgroundImage) {
      backgroundImage = picture;
      row.remove();
      return;
    }

    // Check for heading
    const h1 = content.querySelector('h1, h2, h3');
    if (h1 && !heading) {
      heading = h1;
      row.remove();
      return;
    }

    // Check for CTA link
    const link = content.querySelector('a');
    if (link && !ctaLink) {
      ctaLink = link;
      row.remove();
      return;
    }

    // Remaining text content is tagline
    const text = content.textContent?.trim();
    if (text && !tagline && !link) {
      tagline = text;
      row.remove();
    }
  });

  // Clear block and rebuild structure
  block.innerHTML = '';

  // Create asset wrapper for background image
  if (backgroundImage) {
    const assetWrapper = document.createElement('div');
    assetWrapper.className = 'rich-header-asset';
    assetWrapper.appendChild(backgroundImage);
    block.appendChild(assetWrapper);
  }

  // Create content wrapper
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'rich-header-content';

  // Add heading
  if (heading) {
    heading.className = 'rich-header-title';
    contentWrapper.appendChild(heading);
  }

  // Add tagline
  if (tagline) {
    const taglineEl = document.createElement('p');
    taglineEl.className = 'rich-header-tagline';
    taglineEl.textContent = tagline;
    contentWrapper.appendChild(taglineEl);
  }

  // Add CTA
  if (ctaLink) {
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'rich-header-cta';
    ctaLink.className = 'rich-header-button';

    // Add arrow icon
    const arrow = document.createElement('span');
    arrow.className = 'rich-header-button-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    ctaLink.appendChild(arrow);

    ctaWrapper.appendChild(ctaLink);
    contentWrapper.appendChild(ctaWrapper);
  }

  block.appendChild(contentWrapper);
}

