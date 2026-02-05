export default function decorate(block) {
  // Find all headings and wrap them in a content container
  const headings = block.querySelectorAll('h1, h2, h3, h4, h5, h6');
  const buttons = block.querySelectorAll('.button-container');

  // Create content wrapper
  const content = document.createElement('div');
  content.className = 'start-cta-content';

  // Create headings wrapper
  const headingsWrapper = document.createElement('div');
  headingsWrapper.className = 'start-cta-headings';

  headings.forEach((heading) => {
    headingsWrapper.appendChild(heading.cloneNode(true));
  });

  content.appendChild(headingsWrapper);

  // Create button group wrapper
  if (buttons.length > 0) {
    const buttonGroup = document.createElement('div');
    buttonGroup.className = 'start-cta-buttons';
    buttons.forEach((btn) => {
      buttonGroup.appendChild(btn.cloneNode(true));
    });
    content.appendChild(buttonGroup);
  }

  // Clear block and add new structure
  block.textContent = '';
  block.appendChild(content);
}
