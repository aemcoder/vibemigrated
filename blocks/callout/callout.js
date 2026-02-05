export default function decorate(block) {
  // Get all children and structure them
  const children = [...block.children];

  // Find content elements
  let eyebrow = null;
  let heading = null;
  let body = null;

  children.forEach((row) => {
    const cells = [...row.children];
    cells.forEach((cell) => {
      const text = cell.textContent.trim();
      const hasEm = cell.querySelector('em');
      const hasStrong = cell.querySelector('strong');

      // Check if this is the eyebrow (short uppercase text)
      if (text.length < 50 && text === text.toUpperCase() && !heading) {
        eyebrow = cell;
      } else if (hasEm || hasStrong || text.length > 30) {
        // Longer text with emphasis is likely the heading
        if (!heading && (hasEm || text.length > 30)) {
          heading = cell;
        } else if (!body) {
          body = cell;
        }
      }
    });
  });

  // Clear block and rebuild structure
  block.innerHTML = '';

  const container = document.createElement('div');
  container.className = 'callout-container';

  if (eyebrow) {
    const eyebrowEl = document.createElement('span');
    eyebrowEl.className = 'callout-eyebrow';
    eyebrowEl.textContent = eyebrow.textContent.trim();
    container.appendChild(eyebrowEl);
  }

  if (heading) {
    const headingEl = document.createElement('h2');
    headingEl.className = 'callout-heading';
    headingEl.innerHTML = heading.innerHTML;
    container.appendChild(headingEl);
  }

  if (body) {
    const bodyEl = document.createElement('p');
    bodyEl.className = 'callout-body';
    bodyEl.innerHTML = body.innerHTML;
    container.appendChild(bodyEl);
  }

  block.appendChild(container);
}
