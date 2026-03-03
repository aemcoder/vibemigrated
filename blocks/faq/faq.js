export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // First row is the header (heading + subtitle)
  const headerRow = rows[0];
  headerRow.classList.add('faq-header');

  // Remaining rows are FAQ items (question | answer)
  const itemsWrapper = document.createElement('div');
  itemsWrapper.classList.add('faq-items');

  rows.slice(1).forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    const question = cols[0].textContent.trim();
    const answerContent = cols[1].innerHTML;

    const details = document.createElement('details');
    details.classList.add('faq-item');

    const summary = document.createElement('summary');
    summary.classList.add('faq-question');

    const questionText = document.createElement('span');
    questionText.textContent = question;

    const icon = document.createElement('span');
    icon.classList.add('faq-icon');
    icon.setAttribute('aria-hidden', 'true');

    summary.append(questionText, icon);

    const answer = document.createElement('div');
    answer.classList.add('faq-answer');
    answer.innerHTML = answerContent;

    details.append(summary, answer);
    itemsWrapper.append(details);

    row.remove();
  });

  block.append(itemsWrapper);
}
