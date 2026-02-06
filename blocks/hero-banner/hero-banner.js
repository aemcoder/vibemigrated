export default function decorate(block) {
  // Get the rows from the block
  const rows = [...block.children];

  if (rows.length === 0) return;

  // First row contains image, second row contains content
  const [imageRow, contentRow] = rows;

  // Create the hero structure
  const heroContent = document.createElement('div');
  heroContent.className = 'hero-banner-content';

  const heroImage = document.createElement('div');
  heroImage.className = 'hero-banner-image';

  // Process image row
  if (imageRow) {
    const picture = imageRow.querySelector('picture');
    if (picture) {
      heroImage.appendChild(picture.cloneNode(true));
    }
  }

  // Process content row
  if (contentRow) {
    const heading = contentRow.querySelector('h1, h2, h3');
    const description = contentRow.querySelector('p');
    const links = contentRow.querySelectorAll('a');

    if (heading) {
      heroContent.appendChild(heading.cloneNode(true));
    }

    if (description) {
      const descWrapper = document.createElement('div');
      descWrapper.className = 'hero-banner-description';
      descWrapper.appendChild(description.cloneNode(true));
      heroContent.appendChild(descWrapper);
    }

    // Add CTA buttons if present
    if (links.length > 0) {
      const ctaContainer = document.createElement('div');
      ctaContainer.className = 'hero-banner-cta';
      links.forEach((link) => {
        const btn = link.cloneNode(true);
        btn.className = 'hero-banner-button';
        ctaContainer.appendChild(btn);
      });
      heroContent.appendChild(ctaContainer);
    }
  }

  // Clear the block and rebuild with new structure
  block.textContent = '';
  block.appendChild(heroImage);
  block.appendChild(heroContent);
}
