export default function decorate(block) {
  // Build accordion items from block rows (each row: question | answer)
  const rows = [...block.children];
  const accordionContainer = document.createElement('div');
  accordionContainer.classList.add('faq-section-items');

  rows.forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    const question = cols[0].textContent.trim();
    const answer = cols[1].innerHTML;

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

    const answerDiv = document.createElement('div');
    answerDiv.classList.add('faq-answer');
    answerDiv.innerHTML = answer;

    details.append(summary, answerDiv);
    accordionContainer.append(details);

    row.remove();
  });

  // Get the heading and subtitle from section (outside block)
  const section = block.closest('.section');
  const heading = section ? section.querySelector('h2') : null;
  const subtitle = section ? section.querySelector('p:not(.faq-section p)') : null;

  // Build 2-column layout
  const wrapper = document.createElement('div');
  wrapper.classList.add('faq-section-wrapper');

  const leftCol = document.createElement('div');
  leftCol.classList.add('faq-section-left');

  if (heading) {
    leftCol.append(heading);
  }
  if (subtitle && !block.contains(subtitle)) {
    leftCol.append(subtitle);
  }

  const rightCol = document.createElement('div');
  rightCol.classList.add('faq-section-right');
  rightCol.append(accordionContainer);

  wrapper.append(leftCol, rightCol);
  block.textContent = '';
  block.append(wrapper);

  // Toggle open/close and ensure only one open at a time
  block.querySelectorAll('details.faq-item').forEach((detail) => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        block.querySelectorAll('details.faq-item').forEach((other) => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });
}
