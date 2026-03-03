export default function decorate(block) {
  // The block structure:
  // Row 0: heading column | subtitle column (header row)
  // Row 1+: question column | answer column (FAQ items)

  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the header (heading + subtitle)
  const headerRow = rows[0];
  const headerDiv = document.createElement('div');
  headerDiv.className = 'faq-section-header';
  headerDiv.innerHTML = headerRow.innerHTML;
  headerRow.remove();

  // Remaining rows are FAQ items
  const faqList = document.createElement('div');
  faqList.className = 'faq-section-list';

  rows.slice(1).forEach((row) => {
    const cols = [...row.children];
    const question = cols[0]?.textContent?.trim() || '';
    const answer = cols[1]?.innerHTML || '';

    const details = document.createElement('details');
    details.className = 'faq-item';

    const summary = document.createElement('summary');
    summary.className = 'faq-question';

    const questionText = document.createElement('span');
    questionText.textContent = question;
    summary.append(questionText);

    // Plus icon SVG
    const icon = document.createElement('span');
    icon.className = 'faq-icon';
    icon.setAttribute('aria-hidden', 'true');
    summary.append(icon);

    const answerDiv = document.createElement('div');
    answerDiv.className = 'faq-answer';
    answerDiv.innerHTML = answer;

    details.append(summary);
    details.append(answerDiv);
    faqList.append(details);

    row.remove();
  });

  // Build the two-column layout
  const layout = document.createElement('div');
  layout.className = 'faq-section-layout';
  layout.append(headerDiv);
  layout.append(faqList);

  block.textContent = '';
  block.append(layout);
}
