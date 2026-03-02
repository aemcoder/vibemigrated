export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 4) return;

  // Row 0: Feature story (single column with heading, image, title, category)
  const featureRow = rows[0];
  featureRow.classList.add('trending-story-feature');

  // Create sidebar wrapper for the right column
  const sidebar = document.createElement('div');
  sidebar.classList.add('trending-story-sidebar');

  // Row 1: "Featured articles" heading
  rows[1].classList.add('trending-story-sidebar-heading');
  sidebar.append(rows[1]);

  // Rows 2..N-1: Article cards
  for (let i = 2; i < rows.length - 1; i += 1) {
    rows[i].classList.add('trending-story-card');
    sidebar.append(rows[i]);
  }

  // Last row: CTA
  const ctaRow = rows[rows.length - 1];
  ctaRow.classList.add('trending-story-cta');
  sidebar.append(ctaRow);

  // Mark category links in the feature story (last <p> without an <a> child that is a title)
  const featureCol = featureRow.querySelector(':scope > div');
  if (featureCol) {
    const paragraphs = featureCol.querySelectorAll(':scope > p');
    if (paragraphs.length >= 2) {
      paragraphs[paragraphs.length - 1].classList.add('category-link');
    }
  }

  // Mark category links in each card
  block.querySelectorAll('.trending-story-card').forEach((card) => {
    const textCol = card.querySelector(':scope > div:last-child');
    if (textCol) {
      const paragraphs = textCol.querySelectorAll(':scope > p');
      if (paragraphs.length >= 2) {
        paragraphs[paragraphs.length - 1].classList.add('category-link');
      }
    }
  });

  // Rebuild block layout
  block.textContent = '';
  block.append(featureRow);
  block.append(sidebar);
}
