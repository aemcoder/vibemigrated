export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row is the header (heading + subtitle)
  const headerRow = rows[0];
  const headerContent = headerRow.querySelector('div');
  const headerWrapper = document.createElement('div');
  headerWrapper.className = 'faq-section-header';
  if (headerContent) {
    headerWrapper.innerHTML = headerContent.innerHTML;
  }

  // Remaining rows are Q&A pairs
  const accordionWrapper = document.createElement('div');
  accordionWrapper.className = 'faq-section-accordion';

  rows.slice(1).forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    const question = cols[0].textContent.trim();
    const answer = cols[1].innerHTML.trim();

    const details = document.createElement('details');
    details.className = 'faq-item';

    const summary = document.createElement('summary');
    summary.className = 'faq-question';

    const questionText = document.createElement('span');
    questionText.textContent = question;
    summary.append(questionText);

    // Plus/minus icon
    const icon = document.createElement('span');
    icon.className = 'faq-icon';
    icon.setAttribute('aria-hidden', 'true');
    summary.append(icon);

    const answerDiv = document.createElement('div');
    answerDiv.className = 'faq-answer';
    answerDiv.innerHTML = answer;

    details.append(summary);
    details.append(answerDiv);
    accordionWrapper.append(details);
  });

  // Build two-column layout
  const layout = document.createElement('div');
  layout.className = 'faq-section-layout';
  layout.append(headerWrapper);
  layout.append(accordionWrapper);

  block.textContent = '';
  block.append(layout);
}
