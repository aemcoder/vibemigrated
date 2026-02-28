export default function decorate(block) {
  const items = [...block.children];
  block.innerHTML = '';

  items.forEach((item) => {
    const columns = [...item.children];
    const question = columns[0]?.textContent?.trim() || '';
    const answerContent = columns[1]?.innerHTML || '';

    const details = document.createElement('details');
    details.className = 'accordion-item';

    const summary = document.createElement('summary');
    summary.className = 'accordion-question';

    const questionText = document.createElement('span');
    questionText.textContent = question;

    const icon = document.createElement('span');
    icon.className = 'accordion-icon';
    icon.setAttribute('aria-hidden', 'true');

    summary.append(questionText, icon);

    const answer = document.createElement('div');
    answer.className = 'accordion-answer';
    answer.innerHTML = answerContent;

    details.append(summary, answer);
    block.append(details);
  });
}
