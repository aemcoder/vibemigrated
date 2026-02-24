export default function decorate(block) {
  // Get the first (and only) row
  const row = block.children[0];
  if (!row) return;

  const cols = [...row.children];
  if (cols.length < 2) return;

  // Mark columns
  cols[0].classList.add('hero-content');
  cols[1].classList.add('hero-media');

  // Process buttons in content column
  const buttons = cols[0].querySelectorAll('a');
  buttons.forEach((btn, i) => {
    if (i === 0) {
      btn.classList.add('hero-btn', 'hero-btn-primary');
    } else {
      btn.classList.add('hero-btn', 'hero-btn-glass');
      // Add arrow for secondary button
      const arrow = document.createElement('span');
      arrow.classList.add('hero-btn-arrow');
      arrow.textContent = '\u2192';
      btn.appendChild(arrow);
    }
    // Wrap in button container if not already wrapped
    const wrapper = btn.closest('p');
    if (wrapper) {
      wrapper.classList.add('hero-button-wrapper');
    }
  });

  // Find the button wrappers and group them
  const buttonWrappers = cols[0].querySelectorAll('.hero-button-wrapper');
  if (buttonWrappers.length > 0) {
    const group = document.createElement('div');
    group.classList.add('hero-button-group');
    buttonWrappers[0].parentElement.insertBefore(group, buttonWrappers[0]);
    buttonWrappers.forEach((w) => {
      group.appendChild(w);
    });
  }

  // Process image in media column
  const img = cols[1].querySelector('img');
  if (img) {
    img.classList.add('hero-image');
  }
}
