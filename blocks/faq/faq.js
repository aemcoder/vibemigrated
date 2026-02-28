export default function decorate(block) {
  // Get the single row with two columns: left (heading) and right (Q&A pairs)
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const columns = row.querySelectorAll(':scope > div');
  if (columns.length < 2) return;

  const leftCol = columns[0];
  const rightCol = columns[1];

  // Mark the left column as the header area
  leftCol.classList.add('faq-header');

  // Build accordion from right column content
  // Content is pairs of <p><strong>Question</strong></p> followed by <p>Answer</p>
  const paragraphs = [...rightCol.querySelectorAll('p')];
  const accordionContainer = document.createElement('div');
  accordionContainer.classList.add('faq-list');

  let i = 0;
  while (i < paragraphs.length) {
    const questionP = paragraphs[i];
    const strong = questionP.querySelector('strong');

    if (strong) {
      const details = document.createElement('details');
      details.classList.add('faq-item');

      const summary = document.createElement('summary');
      summary.classList.add('faq-question');

      const questionSpan = document.createElement('span');
      questionSpan.textContent = strong.textContent;
      summary.appendChild(questionSpan);

      // Plus icon SVG
      const iconSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      iconSvg.setAttribute('width', '20');
      iconSvg.setAttribute('height', '20');
      iconSvg.setAttribute('viewBox', '0 0 24 24');
      iconSvg.setAttribute('fill', 'none');
      iconSvg.setAttribute('stroke', 'currentColor');
      iconSvg.setAttribute('stroke-width', '2');
      iconSvg.setAttribute('stroke-linecap', 'round');
      iconSvg.setAttribute('stroke-linejoin', 'round');
      iconSvg.setAttribute('aria-hidden', 'true');
      iconSvg.classList.add('faq-icon');

      const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line1.setAttribute('x1', '12');
      line1.setAttribute('y1', '5');
      line1.setAttribute('x2', '12');
      line1.setAttribute('y2', '19');

      const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line2.setAttribute('x1', '5');
      line2.setAttribute('y1', '12');
      line2.setAttribute('x2', '19');
      line2.setAttribute('y2', '12');

      iconSvg.appendChild(line1);
      iconSvg.appendChild(line2);
      summary.appendChild(iconSvg);

      details.appendChild(summary);

      const answerDiv = document.createElement('div');
      answerDiv.classList.add('faq-answer');

      // Collect answer paragraphs until next question or end
      i += 1;
      while (i < paragraphs.length && !paragraphs[i].querySelector('strong')) {
        const answerP = document.createElement('p');
        answerP.textContent = paragraphs[i].textContent;
        answerDiv.appendChild(answerP);
        i += 1;
      }

      details.appendChild(answerDiv);
      accordionContainer.appendChild(details);
    } else {
      i += 1;
    }
  }

  // Replace right column content with accordion
  rightCol.textContent = '';
  rightCol.appendChild(accordionContainer);
  rightCol.classList.add('faq-content');
}
