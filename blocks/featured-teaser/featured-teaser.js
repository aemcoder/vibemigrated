export default function decorate(block) {
  // Get the two columns: content and image
  const [contentCol, imageCol] = [...block.children[0].children];

  // Create content wrapper
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'featured-teaser-content';

  // Create image wrapper
  const imageWrapper = document.createElement('div');
  imageWrapper.className = 'featured-teaser-image';

  // Process content column
  if (contentCol) {
    // Find and mark the pre-title (first p that's not a button container)
    const paragraphs = contentCol.querySelectorAll('p');
    let foundHeading = false;

    paragraphs.forEach((p) => {
      const hasLink = p.querySelector('a');
      const hasStrong = p.querySelector('strong, em');
      const text = p.textContent.trim();

      // Check if this is a CTA button (paragraph with just a link)
      if (hasLink && p.childNodes.length === 1) {
        p.className = 'featured-teaser-cta';
        const link = p.querySelector('a');
        if (link) {
          link.className = 'featured-teaser-button';
        }
      } else if (!foundHeading && text.length < 50 && !hasStrong) {
        // Short text before heading is likely a pre-title
        p.className = 'featured-teaser-pretitle';
      } else {
        p.className = 'featured-teaser-description';
      }
    });

    // Find heading and mark it
    const heading = contentCol.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading) {
      heading.className = 'featured-teaser-title';
      foundHeading = true;
    }

    contentWrapper.innerHTML = contentCol.innerHTML;
  }

  // Process image column
  if (imageCol) {
    const picture = imageCol.querySelector('picture');
    if (picture) {
      imageWrapper.appendChild(picture.cloneNode(true));
    } else {
      imageWrapper.innerHTML = imageCol.innerHTML;
    }
  }

  // Clear block and rebuild with proper structure
  block.textContent = '';
  block.appendChild(imageWrapper);
  block.appendChild(contentWrapper);
}
