export default function decorate(block) {
  const row = block.querySelector(':scope > div');
  if (!row) return;

  const cols = [...row.children];
  if (cols.length >= 2) {
    cols[0].classList.add('hero-content');
    cols[1].classList.add('hero-media');
  }

  // Group button wrappers into a single actions container
  const content = block.querySelector('.hero-content');
  if (content) {
    const buttonWrappers = content.querySelectorAll('p.button-wrapper');
    if (buttonWrappers.length > 0) {
      const group = document.createElement('div');
      group.className = 'hero-actions';
      buttonWrappers[0].before(group);
      buttonWrappers.forEach((bw) => group.appendChild(bw));
    }

    // Force button styling for links within hero
    content.querySelectorAll('a').forEach((a) => {
      if (a.textContent.trim() && !a.querySelector('img')) {
        if (!a.classList.contains('button')) {
          a.classList.add('button');
        }
      }
    });
  }
}
