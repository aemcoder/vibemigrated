/**
 * Tabs Navigation Block
 * Displays avatar-based tab buttons in a responsive grid layout.
 * Each row in the block becomes a tab button with an avatar image and label text.
 */
export default function decorate(block) {
  const tabs = [...block.children];

  // Create the tablist container
  const tablist = document.createElement('div');
  tablist.className = 'tabs-navigation-list';
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'Testimonials');

  tabs.forEach((tab, index) => {
    const cols = [...tab.children];
    const imgCol = cols[0]; // image column
    const textCol = cols[1]; // text column

    // Create button element
    const button = document.createElement('button');
    button.className = 'tabs-navigation-tab';
    button.setAttribute('role', 'tab');
    button.setAttribute('id', `tab-${index}`);
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('aria-controls', `tabpanel-${index}`);
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');

    // Build avatar wrapper
    const avatarWrapper = document.createElement('div');
    avatarWrapper.className = 'tabs-navigation-avatar';
    const img = imgCol.querySelector('img');
    if (img) {
      img.classList.add('tabs-navigation-avatar-img');
      img.width = 48;
      img.height = 48;
      avatarWrapper.appendChild(img);
    }

    // Build text wrapper
    const textWrapper = document.createElement('div');
    textWrapper.className = 'tabs-navigation-text';

    const paragraphs = textCol.querySelectorAll('p');
    paragraphs.forEach((p, pIdx) => {
      const div = document.createElement('div');
      if (pIdx === 0) {
        div.className = 'tabs-navigation-name';
        div.innerHTML = p.innerHTML;
      } else {
        div.className = 'tabs-navigation-role';
        div.textContent = p.textContent;
      }
      textWrapper.appendChild(div);
    });

    button.appendChild(avatarWrapper);
    button.appendChild(textWrapper);
    tablist.appendChild(button);
  });

  // Clear block and append tablist
  block.textContent = '';
  block.appendChild(tablist);

  // Add keyboard navigation
  const allTabs = tablist.querySelectorAll('.tabs-navigation-tab');
  tablist.addEventListener('keydown', (e) => {
    const currentIndex = [...allTabs].findIndex((t) => t === document.activeElement);
    let newIndex;

    if (e.key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % allTabs.length;
    } else if (e.key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + allTabs.length) % allTabs.length;
    } else if (e.key === 'Home') {
      newIndex = 0;
    } else if (e.key === 'End') {
      newIndex = allTabs.length - 1;
    }

    if (newIndex !== undefined) {
      e.preventDefault();
      allTabs.forEach((t) => {
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });
      allTabs[newIndex].setAttribute('aria-selected', 'true');
      allTabs[newIndex].setAttribute('tabindex', '0');
      allTabs[newIndex].focus();
    }
  });

  // Add click handling
  allTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      allTabs.forEach((t) => {
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');
    });
  });
}
