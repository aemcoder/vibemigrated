export default function decorate(block) {
  // Block has a single row with multiple columns (title in first col's h2, cards in cols)
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];

  // Find the h2 title - it's inside the first column
  const firstCol = cols[0];
  const h2 = firstCol ? firstCol.querySelector('h2') : null;

  // Create title wrapper
  if (h2) {
    const titleWrapper = document.createElement('div');
    titleWrapper.classList.add('special-offers-card-title');
    titleWrapper.appendChild(h2);
    block.insertBefore(titleWrapper, block.firstChild);
  }

  // Create cards container
  const container = document.createElement('div');
  container.classList.add('special-offers-card-container');

  // Each column becomes a card
  cols.forEach((col) => {
    // Skip if column is now empty (had only h2)
    if (col.children.length === 0 && col.textContent.trim() === '') return;
    col.classList.add('special-offers-card-item');
    container.appendChild(col);
  });

  // Replace the original row with the container
  row.remove();
  block.appendChild(container);

  // Add background image wrapper to the section
  const section = block.closest('.section');
  if (section) {
    section.classList.add('special-offers-bg');
  }
}
