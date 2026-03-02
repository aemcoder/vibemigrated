export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  // First row is the featured card (large)
  const featured = rows[0];
  featured.classList.add('insights-cards-featured');

  // Remaining rows are side cards (small, stacked)
  const sideWrapper = document.createElement('div');
  sideWrapper.classList.add('insights-cards-side');

  rows.slice(1).forEach((row) => {
    row.classList.add('insights-cards-side-item');
    sideWrapper.append(row);
  });

  // Create a grid container
  const grid = document.createElement('div');
  grid.classList.add('insights-cards-grid');
  grid.append(featured);
  grid.append(sideWrapper);

  block.prepend(grid);

  // Handle images - wrap in figure for consistent styling
  block.querySelectorAll('picture').forEach((pic) => {
    const img = pic.querySelector('img');
    if (img) {
      img.loading = 'lazy';
    }
  });

  // Mark "Read more" links
  block.querySelectorAll('p').forEach((p) => {
    const link = p.querySelector('a');
    if (link && link.textContent.trim().toLowerCase().startsWith('read more')) {
      p.classList.add('read-more');
    }
  });
}
