export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 5) return;

  // Row 0: Feature story (single column with h2, image, title, category)
  const featureRow = rows[0];
  featureRow.classList.add('trending-story-feature');

  // Row 1: "Featured articles" heading row
  const headingRow = rows[1];
  headingRow.classList.add('trending-story-articles-heading');

  // Rows 2-3: Article cards
  const articleRows = [rows[2], rows[3]];
  articleRows.forEach((row) => row.classList.add('trending-story-card'));

  // Row 4: CTA button
  const ctaRow = rows[4];
  ctaRow.classList.add('trending-story-cta');
  const ctaLink = ctaRow.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('trending-story-cta-button');
  }

  // Build the two-column layout
  const leftColumn = document.createElement('div');
  leftColumn.classList.add('trending-story-left');
  leftColumn.append(featureRow);

  const rightColumn = document.createElement('div');
  rightColumn.classList.add('trending-story-right');
  rightColumn.append(headingRow);
  articleRows.forEach((row) => rightColumn.append(row));
  rightColumn.append(ctaRow);

  block.innerHTML = '';
  block.append(leftColumn);
  block.append(rightColumn);

  // Style category links (em > a pattern)
  block.querySelectorAll('em a').forEach((link) => {
    link.classList.add('trending-story-category');
    const em = link.closest('em');
    if (em && em.parentElement) {
      em.parentElement.replaceChild(link, em);
    }
  });

  // Make feature image a link if not already wrapped
  const featureImg = featureRow.querySelector('picture');
  const featureTitleLink = featureRow.querySelector('p a');
  if (featureImg && featureTitleLink && featureImg.parentElement.tagName !== 'A') {
    const imgLink = document.createElement('a');
    imgLink.href = featureTitleLink.href;
    imgLink.setAttribute('aria-label', featureTitleLink.textContent.trim());
    imgLink.classList.add('trending-story-feature-img-link');
    featureImg.parentElement.insertBefore(imgLink, featureImg);
    imgLink.append(featureImg);
  }
}
