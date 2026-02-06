export default function decorate(block) {
  /* Decorate each card */
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('sports-card');

    // Get the content columns
    const columns = [...card.children];

    // First column: image (should appear first visually)
    const imageCol = columns[0];
    if (imageCol) {
      imageCol.classList.add('sports-card-image');
      const picture = imageCol.querySelector('picture');
      if (picture) {
        picture.classList.add('sports-card-picture');
      }
    }

    // Second column: content (title, description, link)
    const contentCol = columns[1];
    if (contentCol) {
      contentCol.classList.add('sports-card-content');

      // Style the heading
      const heading = contentCol.querySelector('h2, h3, h4');
      if (heading) {
        heading.classList.add('sports-card-title');
      }

      // Style paragraphs - only non-link paragraphs
      const paragraphs = contentCol.querySelectorAll('p');
      paragraphs.forEach((p) => {
        if (!p.querySelector('a')) {
          p.classList.add('sports-card-description');
        } else {
          // This is the link container
          p.classList.add('sports-card-link-container');
        }
      });

      // Style links as circular arrow buttons
      const links = contentCol.querySelectorAll('a');
      links.forEach((link) => {
        // Remove default EDS button class
        link.classList.remove('button');
        link.classList.add('sports-card-link');
        // Replace link text with arrow icon
        link.setAttribute('aria-label', link.textContent.trim());
        link.innerHTML = '<span class="arrow-icon">&#8594;</span>';
      });
    }
  });
}
