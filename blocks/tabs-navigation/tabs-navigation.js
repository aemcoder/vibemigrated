export default function decorate(block) {
  // Set tablist role on the block
  block.setAttribute('role', 'tablist');
  block.setAttribute('aria-label', 'Testimonials');

  const rows = [...block.children];
  rows.forEach((row, index) => {
    // Convert each row into a tab button
    const button = document.createElement('button');
    button.className = 'tab-button';
    button.setAttribute('role', 'tab');
    button.setAttribute('id', `tab-${index}`);
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');

    // Get columns
    const cols = [...row.children];
    const imageCol = cols[0];
    const textCol = cols[1];

    // Build avatar
    const avatarWrapper = document.createElement('div');
    avatarWrapper.className = 'tab-avatar';
    const img = imageCol?.querySelector('img');
    if (img) {
      img.setAttribute('width', '48');
      img.setAttribute('height', '48');
      avatarWrapper.appendChild(img);
    }

    // Build text
    const textWrapper = document.createElement('div');
    textWrapper.className = 'tab-text';
    if (textCol) {
      textWrapper.innerHTML = textCol.innerHTML;
    }

    button.appendChild(avatarWrapper);
    button.appendChild(textWrapper);

    // Replace row with button
    row.replaceWith(button);

    // Keyboard navigation
    button.addEventListener('keydown', (e) => {
      const tabs = [...block.querySelectorAll('[role="tab"]')];
      let idx = tabs.indexOf(button);
      if (e.key === 'ArrowRight') idx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') idx = (idx - 1 + tabs.length) % tabs.length;
      else return;
      tabs.forEach((t) => {
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });
      tabs[idx].setAttribute('aria-selected', 'true');
      tabs[idx].setAttribute('tabindex', '0');
      tabs[idx].focus();
    });

    // Click handler
    button.addEventListener('click', () => {
      const tabs = [...block.querySelectorAll('[role="tab"]')];
      tabs.forEach((t) => {
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });
      button.setAttribute('aria-selected', 'true');
      button.setAttribute('tabindex', '0');
    });
  });
}
