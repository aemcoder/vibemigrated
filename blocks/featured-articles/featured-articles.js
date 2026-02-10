/**
 * Featured Articles Block
 * Displays a featured story on the left and smaller article cards on the right
 */
export default function decorate(block) {
  // Remove .button class from all links except those in button-container
  // This prevents EDS default button styling on article title links
  block.querySelectorAll('a.button').forEach((link) => {
    const parent = link.closest('p');
    if (!parent || !parent.classList.contains('button-container')) {
      link.classList.remove('button');
    }
  });

  // Also remove button-container class from paragraphs that aren't CTAs
  block.querySelectorAll('p.button-container').forEach((p) => {
    const link = p.querySelector('a');
    if (link) {
      const text = link.textContent.trim().toLowerCase();
      // Only keep button-container for actual CTA buttons
      if (!text.includes('keep up to date') && !text.includes('latest news')) {
        p.classList.remove('button-container');
      }
    }
  });

  // Get all rows
  const rows = [...block.children];

  if (rows.length < 2) {
    console.warn('Featured Articles block requires at least 2 rows');
    return;
  }

  // First row is the featured story (left column)
  const featuredRow = rows[0];
  featuredRow.classList.add('featured-story');

  // Second row is the articles list container (right column)
  const articlesRow = rows[1];
  articlesRow.classList.add('articles-list');
}

