export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the header (title + subtitle)
  const headerRow = rows[0];
  headerRow.className = 'faq-section-header';

  // Remaining rows are FAQ items (question | answer)
  const faqList = document.createElement('div');
  faqList.className = 'faq-section-list';

  rows.slice(1).forEach((row) => {
    const label = row.children[0];
    const body = row.children[1];

    const summary = document.createElement('summary');
    summary.className = 'faq-item-label';
    summary.append(...label.childNodes);

    // Add the plus/minus icon
    const icon = document.createElement('span');
    icon.className = 'faq-icon';
    icon.setAttribute('aria-hidden', 'true');
    summary.append(icon);

    body.className = 'faq-item-body';

    const details = document.createElement('details');
    details.className = 'faq-item';
    details.append(summary, body);

    faqList.append(details);
    row.remove();
  });

  block.append(faqList);
}
