export default function decorate(block) {
  const rows = [...block.children];

  // Clear the block and rebuild as a grid
  block.textContent = '';

  rows.forEach((row, index) => {
    const card = document.createElement('div');
    card.classList.add('grid-card');
    card.dataset.index = index;

    const cols = [...row.children];
    const imgCol = cols[0];
    const textCol = cols[1];

    // Extract image and set as background
    const img = imgCol?.querySelector('img');
    if (img) {
      card.style.backgroundImage = `url('${img.src}')`;
      card.classList.add('has-image');
    }

    // Build content overlay
    const overlay = document.createElement('div');
    overlay.classList.add('grid-card-overlay');

    if (textCol) {
      // Move all text content into overlay
      [...textCol.children].forEach((child) => {
        overlay.appendChild(child.cloneNode(true));
      });
    }

    // Determine card type based on content
    const heading = overlay.querySelector('h2');
    const paragraph = overlay.querySelector('p');
    const blockquote = overlay.querySelector('blockquote');
    const buttons = overlay.querySelectorAll('a');

    // Mark featured card (first card - CEO quote)
    if (index === 0) {
      card.classList.add('card-featured');
    }

    // Mark stat card (pipeline stats - no image)
    if (!img && heading) {
      card.classList.add('card-stat');
    }

    // Mark wide cards (sustainability banner)
    if (index === 5) {
      card.classList.add('card-wide');
    }

    card.appendChild(overlay);
    block.appendChild(card);
  });
}
