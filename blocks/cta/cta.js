export default function decorate(block) {
  // Get the single row/cell content
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cell = row.querySelector(':scope > div');
  if (!cell) return;

  // Find the label (h5), heading (h2), and CTA link
  const label = cell.querySelector('h5');
  const heading = cell.querySelector('h2');
  const ctaWrapper = cell.querySelector('p');

  // Wrap content in a structured container
  const container = document.createElement('div');
  container.classList.add('cta-content');

  if (label) {
    label.classList.add('cta-label');
    container.append(label);
  }

  if (heading) {
    heading.classList.add('cta-heading');
    container.append(heading);
  }

  if (ctaWrapper) {
    const link = ctaWrapper.querySelector('a');
    if (link) {
      link.classList.add('cta-button');
      ctaWrapper.classList.add('cta-action');
    }
    container.append(ctaWrapper);
  }

  // Replace block content
  block.textContent = '';
  block.append(container);
}
