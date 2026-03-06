export default function decorate(block) {
  const rows = [...block.children];
  block.setAttribute('role', 'tablist');
  block.setAttribute('aria-label', 'Testimonials');

  rows.forEach((row, index) => {
    // Convert row div to a button
    const button = document.createElement('button');
    button.className = 'navigation-tabs-item';
    button.setAttribute('role', 'tab');
    button.setAttribute('id', `tab-${index}`);
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');

    const cols = [...row.children];
    const imgCol = cols[0];
    const textCol = cols[1];

    // Build avatar wrapper
    const avatarWrapper = document.createElement('div');
    avatarWrapper.className = 'navigation-tabs-avatar';
    const img = imgCol.querySelector('img');
    if (img) {
      img.classList.add('navigation-tabs-avatar-img');
      avatarWrapper.appendChild(img);
    }

    // Build text wrapper
    const textWrapper = document.createElement('div');
    textWrapper.className = 'navigation-tabs-text';
    if (textCol) {
      textWrapper.innerHTML = textCol.innerHTML;
    }

    button.appendChild(avatarWrapper);
    button.appendChild(textWrapper);

    row.replaceWith(button);
  });

  // Add keyboard navigation
  block.addEventListener('keydown', (e) => {
    const tabs = [...block.querySelectorAll('[role="tab"]')];
    const currentIndex = tabs.indexOf(document.activeElement);
    let newIndex;

    if (e.key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else {
      return;
    }

    tabs[currentIndex].setAttribute('aria-selected', 'false');
    tabs[currentIndex].setAttribute('tabindex', '-1');
    tabs[newIndex].setAttribute('aria-selected', 'true');
    tabs[newIndex].setAttribute('tabindex', '0');
    tabs[newIndex].focus();
  });
}
