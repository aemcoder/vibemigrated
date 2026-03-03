/*
 * FAQ Section Block
 * Two-column layout: heading/subtitle on left, accordion items on right
 */

export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the heading area
  const headingRow = rows[0];
  const headingWrapper = document.createElement('div');
  headingWrapper.className = 'faq-section-heading';
  // Get heading and subtitle from the first row's columns
  const headingCol = headingRow.children[0];
  if (headingCol) {
    headingWrapper.append(...headingCol.childNodes);
  }

  // Remaining rows are FAQ items
  const faqList = document.createElement('div');
  faqList.className = 'faq-section-list';

  rows.slice(1).forEach((row) => {
    const label = row.children[0];
    const body = row.children[1];

    const summary = document.createElement('summary');
    summary.className = 'faq-section-item-label';
    if (label) summary.append(...label.childNodes);

    const bodyDiv = document.createElement('div');
    bodyDiv.className = 'faq-section-item-body';
    if (body) bodyDiv.append(...body.childNodes);

    const details = document.createElement('details');
    details.className = 'faq-section-item';
    details.append(summary, bodyDiv);

    faqList.append(details);
  });

  // Clear and rebuild the block
  block.textContent = '';
  block.append(headingWrapper, faqList);
}
