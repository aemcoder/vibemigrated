export default function decorate(block) {
  const rows = [...block.children];

  // Create the tab menu container
  const tabMenu = document.createElement('div');
  tabMenu.classList.add('tabs-menu');
  tabMenu.setAttribute('role', 'tablist');
  tabMenu.setAttribute('aria-label', 'Testimonials');

  rows.forEach((row, index) => {
    const cols = [...row.children];

    // Create tab button
    const button = document.createElement('button');
    button.classList.add('tabs-menu-item');
    button.setAttribute('role', 'tab');
    button.setAttribute('id', `tab-${index}`);
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');

    // Build inner content: avatar + text
    const inner = document.createElement('div');
    inner.classList.add('tabs-menu-item-inner');

    // First column: image (avatar)
    if (cols[0]) {
      const avatarWrap = document.createElement('div');
      avatarWrap.classList.add('tabs-avatar');
      const img = cols[0].querySelector('img');
      if (img) {
        img.classList.add('tabs-avatar-img');
        avatarWrap.appendChild(img);
      }
      inner.appendChild(avatarWrap);
    }

    // Second column: name and subtitle
    if (cols[1]) {
      const textWrap = document.createElement('div');
      textWrap.classList.add('tabs-menu-text');

      const nameEl = cols[1].querySelector('strong');
      if (nameEl) {
        const nameDiv = document.createElement('div');
        nameDiv.classList.add('tabs-name');
        nameDiv.textContent = nameEl.textContent;
        textWrap.appendChild(nameDiv);
      }

      // Get the subtitle: it may be in a second div or a text node
      const allText = cols[1].querySelectorAll('div');
      if (allText.length > 1) {
        const subtitleDiv = document.createElement('div');
        subtitleDiv.classList.add('tabs-subtitle');
        subtitleDiv.textContent = allText[allText.length - 1].textContent;
        textWrap.appendChild(subtitleDiv);
      } else {
        // Try to find text after the strong tag
        const children = [...cols[1].childNodes];
        children.forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE && child.textContent.trim()) {
            const subtitleDiv = document.createElement('div');
            subtitleDiv.classList.add('tabs-subtitle');
            subtitleDiv.textContent = child.textContent.trim();
            textWrap.appendChild(subtitleDiv);
          }
        });
      }

      inner.appendChild(textWrap);
    }

    button.appendChild(inner);
    tabMenu.appendChild(button);

    // Remove original row
    row.remove();
  });

  block.appendChild(tabMenu);

  // Add keyboard navigation
  tabMenu.addEventListener('keydown', (e) => {
    const tabs = [...tabMenu.querySelectorAll('.tabs-menu-item')];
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
