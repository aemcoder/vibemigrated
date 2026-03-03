export default function decorate(block) {
  // Find the picture element and promote it to a background
  const picture = block.querySelector('picture');

  if (picture) {
    // Create background container
    const bgContainer = document.createElement('div');
    bgContainer.classList.add('hero-background');
    bgContainer.appendChild(picture);

    // Get the content column (first cell)
    const row = block.children[0];
    const col = row?.children[0];

    if (col) {
      // Wrap remaining text content in a card
      const card = document.createElement('div');
      card.classList.add('hero-card');

      // Move all remaining children to the card
      while (col.firstChild) {
        card.appendChild(col.firstChild);
      }

      // Assemble: background first, then card overlay
      col.appendChild(bgContainer);
      col.appendChild(card);
    }
  }
}
