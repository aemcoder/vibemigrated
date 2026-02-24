export default function decorate(block) {
  // Get the single row/column content
  const row = block.querySelector(':scope > div');
  const col = row?.querySelector(':scope > div');

  if (!col) return;

  // Find the first paragraph (eyebrow)
  const firstP = col.querySelector('p:first-child');
  if (firstP) {
    firstP.classList.add('callout-eyebrow');
  }

  // Find heading
  const heading = col.querySelector('h2');
  if (heading) {
    heading.classList.add('callout-heading');
  }

  // Find description (last paragraph)
  const paragraphs = col.querySelectorAll('p');
  const lastP = paragraphs[paragraphs.length - 1];
  if (lastP && lastP !== firstP) {
    lastP.classList.add('callout-description');
  }

  // Add wrapper class
  col.classList.add('callout-content');
}
