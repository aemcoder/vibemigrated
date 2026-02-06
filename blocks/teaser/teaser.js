export default function decorate(block) {
  // Get the content from the block structure
  const rows = [...block.children];

  if (rows.length === 0) return;

  // Create the teaser structure
  const teaserContent = document.createElement('div');
  teaserContent.className = 'teaser-content';

  const teaserImage = document.createElement('div');
  teaserImage.className = 'teaser-image';

  // Process each row
  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      // Check for images
      const picture = col.querySelector('picture');
      if (picture) {
        teaserImage.appendChild(picture);
        return;
      }

      // Check for headings
      const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) {
        teaserContent.appendChild(heading);
      }

      // Check for paragraphs (description)
      const paragraphs = col.querySelectorAll('p');
      paragraphs.forEach((p) => {
        // Check if paragraph contains a link (CTA button)
        const link = p.querySelector('a');
        if (link) {
          const actionContainer = document.createElement('div');
          actionContainer.className = 'teaser-action';
          link.className = 'teaser-cta';
          actionContainer.appendChild(link);
          teaserContent.appendChild(actionContainer);
        } else if (p.textContent.trim()) {
          // Regular description paragraph
          const desc = document.createElement('div');
          desc.className = 'teaser-description';
          desc.textContent = p.textContent;
          teaserContent.appendChild(desc);
        }
      });
    });
  });

  // Clear and rebuild block - image on top, content below
  block.textContent = '';
  block.appendChild(teaserImage);
  block.appendChild(teaserContent);
}
