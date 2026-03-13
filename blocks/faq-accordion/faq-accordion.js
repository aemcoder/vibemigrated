/**
 * FAQ Accordion Block
 * Converts plain HTML content into interactive tab panels for FAQ content
 */

export default function decorate(block) {
  const tabContainer = document.createElement('div');
  tabContainer.className = 'faq-accordion-container';

  const tabList = document.createElement('div');
  tabList.className = 'faq-accordion-list';
  tabList.setAttribute('role', 'tablist');

  const tabPanels = document.createElement('div');
  tabPanels.className = 'faq-accordion-panels';

  // Get all rows (each row = one tab)
  const rows = Array.from(block.children);

  rows.forEach((row, index) => {
    const cells = Array.from(row.children);
    if (cells.length < 2) return;

    const tabLabel = cells[0].textContent.trim();
    const tabContent = cells[1];

    // Create tab button
    const tabButton = document.createElement('button');
    tabButton.className = 'faq-accordion-button';
    tabButton.setAttribute('role', 'tab');
    tabButton.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    tabButton.setAttribute('aria-controls', `faq-tabpanel-${index}`);
    tabButton.setAttribute('id', `faq-tab-${index}`);
    tabButton.textContent = tabLabel;
    if (index === 0) {
      tabButton.classList.add('active');
    }

    // Create tab panel
    const panel = document.createElement('div');
    panel.className = 'faq-accordion-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('id', `faq-tabpanel-${index}`);
    panel.setAttribute('aria-labelledby', `faq-tab-${index}`);
    if (index === 0) {
      panel.classList.add('active');
    }

    // Move content into panel
    while (tabContent.firstChild) {
      panel.appendChild(tabContent.firstChild);
    }

    tabList.appendChild(tabButton);
    tabPanels.appendChild(panel);

    // Add click handler
    tabButton.addEventListener('click', () => {
      handleTabClick(tabList, tabPanels, index);
    });

    // Add keyboard navigation
    tabButton.addEventListener('keydown', (e) => {
      handleTabKeydown(e, tabList, rows.length);
    });
  });

  tabContainer.appendChild(tabList);
  tabContainer.appendChild(tabPanels);

  // Clear original content and insert new structure
  block.textContent = '';
  block.appendChild(tabContainer);
}

function handleTabClick(tabList, tabPanels, index) {
  // Deactivate all tabs and panels
  Array.from(tabList.children).forEach((tab) => {
    tab.classList.remove('active');
    tab.setAttribute('aria-selected', 'false');
  });
  Array.from(tabPanels.children).forEach((panel) => {
    panel.classList.remove('active');
  });

  // Activate selected tab and panel
  tabList.children[index].classList.add('active');
  tabList.children[index].setAttribute('aria-selected', 'true');
  tabPanels.children[index].classList.add('active');
  tabList.children[index].focus();
}

function handleTabKeydown(e, tabList, totalTabs) {
  const tabs = Array.from(tabList.children);
  const currentIndex = tabs.indexOf(e.currentTarget);
  let nextIndex = currentIndex;

  if (e.key === 'ArrowRight') {
    nextIndex = (currentIndex + 1) % totalTabs;
    e.preventDefault();
  } else if (e.key === 'ArrowLeft') {
    nextIndex = (currentIndex - 1 + totalTabs) % totalTabs;
    e.preventDefault();
  } else if (e.key === 'Home') {
    nextIndex = 0;
    e.preventDefault();
  } else if (e.key === 'End') {
    nextIndex = totalTabs - 1;
    e.preventDefault();
  }

  if (nextIndex !== currentIndex) {
    handleTabClick(tabList, tabList.parentElement.querySelector('.faq-accordion-panels'), nextIndex);
  }
}
