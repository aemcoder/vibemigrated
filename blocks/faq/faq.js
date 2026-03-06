export default function decorate(block) {
  // First row is the header row (heading + subtitle)
  // Remaining rows are FAQ items (question | answer)
  const rows = [...block.children];
  if (rows.length < 2) return;

  // Extract header row
  const headerRow = rows[0];
  headerRow.classList.add('faq-header');

  // Build accordion from remaining rows
  const accordionContainer = document.createElement('div');
  accordionContainer.classList.add('faq-accordion');

  rows.slice(1).forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    const question = cols[0].textContent.trim();
    const answer = cols[1];

    const details = document.createElement('details');
    details.classList.add('faq-item');

    const summary = document.createElement('summary');
    summary.classList.add('faq-question');

    const questionText = document.createElement('span');
    questionText.textContent = question;
    summary.append(questionText);

    // Plus/minus icon
    const icon = document.createElement('span');
    icon.classList.add('faq-icon');
    icon.setAttribute('aria-hidden', 'true');
    summary.append(icon);

    const answerDiv = document.createElement('div');
    answerDiv.classList.add('faq-answer');
    answerDiv.innerHTML = answer.innerHTML;

    details.append(summary);
    details.append(answerDiv);
    accordionContainer.append(details);

    // Remove original row
    row.remove();
  });

  block.append(accordionContainer);
}
