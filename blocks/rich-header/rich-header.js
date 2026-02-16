export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // Expected structure:
  // Row 1: Background image
  // Row 2: Heading text
  // Row 3: Strapline text
  // Row 4: CTA link

  // Extract content from rows
  const [imageRow, headingRow, straplineRow, ctaRow] = rows;

  // Create container structure
  const container = document.createElement('div');
  container.className = 'rich-header-container';

  // Handle background image
  if (imageRow) {
    const picture = imageRow.querySelector('picture');
    if (picture) {
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'rich-header-image';
      imageWrapper.appendChild(picture.cloneNode(true));
      container.appendChild(imageWrapper);
    }
  }

  // Create content wrapper
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'rich-header-content';

  // Handle heading
  if (headingRow) {
    const headingText = headingRow.textContent.trim();
    if (headingText) {
      const heading = document.createElement('h1');
      heading.className = 'rich-header-title';
      heading.innerHTML = `<span>${headingText}</span>`;
      contentWrapper.appendChild(heading);
    }
  }

  // Handle strapline
  if (straplineRow) {
    const straplineText = straplineRow.textContent.trim();
    if (straplineText) {
      const strapline = document.createElement('div');
      strapline.className = 'rich-header-strapline';
      strapline.textContent = straplineText;
      contentWrapper.appendChild(strapline);
    }
  }

  // Handle CTA
  if (ctaRow) {
    const link = ctaRow.querySelector('a');
    if (link) {
      const ctaWrapper = document.createElement('div');
      ctaWrapper.className = 'rich-header-cta';
      const ctaLink = link.cloneNode(true);
      ctaLink.className = 'rich-header-button';
      // Add arrow span for styling
      const buttonText = ctaLink.textContent.trim();
      ctaLink.innerHTML = `<span>${buttonText}</span>`;
      ctaWrapper.appendChild(ctaLink);
      contentWrapper.appendChild(ctaWrapper);
    }
  }

  container.appendChild(contentWrapper);

  // Clear and rebuild block
  block.textContent = '';
  block.appendChild(container);
}
