export default function decorate(block) {
  // Process each card row
  const cards = [...block.children];
  cards.forEach((card) => {
    card.classList.add('results-card');

    // Get the columns in each card
    const columns = [...card.children];
    if (columns.length >= 1) {
      const contentCol = columns[0];

      // Find and mark elements
      const children = [...contentCol.children];
      children.forEach((child, index) => {
        // First element with just a number/stat is the pretitle
        if (index === 0 && child.tagName === 'P') {
          child.classList.add('results-card-stat');
        }
        // Second element is typically the heading
        if (child.tagName.match(/^H[1-6]$/)) {
          child.classList.add('results-card-title');
        }
        // Paragraphs after the heading are descriptions
        if (index > 1 && child.tagName === 'P') {
          child.classList.add('results-card-description');
        }
      });
    }

    // Handle image column if present (for hover states)
    if (columns.length >= 2) {
      columns[1].classList.add('results-card-image');
    }
  });
}
