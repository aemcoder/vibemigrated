export default function decorate(block) {
  // Get the parent section's default-content wrapper for the heading/subtitle
  const section = block.closest('.section');
  const defaultContent = section ? section.querySelector('.default-content-wrapper') : null;

  // Create the two-column grid layout
  const grid = document.createElement('div');
  grid.classList.add('faq-grid');

  // Left column: heading + subtitle
  const leftCol = document.createElement('div');
  leftCol.classList.add('faq-heading');

  if (defaultContent) {
    // Move heading and paragraph from default content into the left column
    const heading = defaultContent.querySelector('h2');
    const subtitle = defaultContent.querySelector('p');
    if (heading) leftCol.appendChild(heading);
    if (subtitle) leftCol.appendChild(subtitle);
    // Remove the now-empty default content wrapper
    if (!defaultContent.children.length) {
      defaultContent.remove();
    }
  }

  // Right column: accordion items
  const rightCol = document.createElement('div');
  rightCol.classList.add('faq-items');

  // Transform each row into a details/summary accordion item
  [...block.children].forEach((row) => {
    const question = row.children[0];
    const answer = row.children[1];

    const details = document.createElement('details');
    details.classList.add('faq-item');

    const summary = document.createElement('summary');
    summary.classList.add('faq-question');

    const questionText = document.createElement('span');
    questionText.textContent = question ? question.textContent.trim() : '';

    // Plus/minus icon
    const icon = document.createElement('span');
    icon.classList.add('faq-icon');
    icon.setAttribute('aria-hidden', 'true');

    summary.appendChild(questionText);
    summary.appendChild(icon);

    const answerDiv = document.createElement('div');
    answerDiv.classList.add('faq-answer');
    if (answer) {
      answerDiv.innerHTML = answer.innerHTML;
    }

    details.appendChild(summary);
    details.appendChild(answerDiv);
    rightCol.appendChild(details);
  });

  grid.appendChild(leftCol);
  grid.appendChild(rightCol);

  // Clear block and replace with grid
  block.textContent = '';
  block.appendChild(grid);
}
