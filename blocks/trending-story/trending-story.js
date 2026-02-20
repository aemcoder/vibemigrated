export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 5) return;

  // Row 0: Featured story (image + text) — the main "Trending story"
  const featureRow = rows[0];
  featureRow.classList.add('trending-story-feature');

  // Reorder feature: heading above image, then description below
  const featureCols = [...featureRow.children];
  if (featureCols.length >= 2) {
    const imageCol = featureCols[0];
    const textCol = featureCols[1];
    imageCol.classList.add('trending-story-feature-image');
    textCol.classList.add('trending-story-feature-text');

    // Extract heading from text column
    const heading = textCol.querySelector('h2');

    // Rebuild feature: heading div, then image div, then text div
    featureRow.innerHTML = '';
    if (heading) {
      const headingDiv = document.createElement('div');
      headingDiv.classList.add('trending-story-feature-heading');
      headingDiv.append(heading);
      featureRow.append(headingDiv);
    }
    featureRow.append(imageCol, textCol);
  }

  // Row 1: "Featured articles" heading
  const headingRow = rows[1];
  headingRow.classList.add('trending-story-heading');

  // Rows 2 & 3: Article cards
  const articleRows = [rows[2], rows[3]];
  articleRows.forEach((row) => {
    row.classList.add('trending-story-article');
  });

  // Row 4: CTA button
  const ctaRow = rows[4];
  ctaRow.classList.add('trending-story-cta');

  // Style the CTA link as a button
  const ctaLink = ctaRow.querySelector('a');
  if (ctaLink) {
    ctaLink.classList.add('trending-story-button');
  }

  // Wrap the right side (heading + articles + CTA)
  const rightSide = document.createElement('div');
  rightSide.classList.add('trending-story-right');
  rightSide.append(headingRow, ...articleRows, ctaRow);

  // Wrap the left side (feature)
  const leftSide = document.createElement('div');
  leftSide.classList.add('trending-story-left');
  leftSide.append(featureRow);

  // Build the two-column layout
  block.innerHTML = '';
  block.append(leftSide, rightSide);

  // Optimize images
  block.querySelectorAll('img').forEach((img) => {
    img.loading = 'lazy';
  });
}
