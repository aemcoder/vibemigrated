export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // Build tab navigation
  const tabNav = document.createElement('div');
  tabNav.classList.add('author-bio-tabs');

  // Build tab panels container
  const panelsContainer = document.createElement('div');
  panelsContainer.classList.add('author-bio-panels');

  rows.forEach((row, index) => {
    // Extract author name from the first <strong> in the second column
    const cols = [...row.children];
    const textCol = cols[1];
    const nameEl = textCol ? textCol.querySelector('strong') : null;
    const authorName = nameEl ? nameEl.textContent : `Author ${index + 1}`;

    // Create tab button
    const tabBtn = document.createElement('button');
    tabBtn.classList.add('author-bio-tab');
    tabBtn.textContent = authorName;
    tabBtn.setAttribute('role', 'tab');
    tabBtn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    tabBtn.setAttribute('aria-controls', `author-panel-${index}`);
    tabBtn.setAttribute('id', `author-tab-${index}`);
    tabBtn.setAttribute('tabindex', index === 0 ? '0' : '-1');
    tabNav.appendChild(tabBtn);

    // Create panel
    const panel = document.createElement('div');
    panel.classList.add('author-bio-panel');
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('id', `author-panel-${index}`);
    panel.setAttribute('aria-labelledby', `author-tab-${index}`);
    if (index !== 0) panel.setAttribute('hidden', '');

    // Build 2-column layout inside panel
    const grid = document.createElement('div');
    grid.classList.add('author-bio-grid');

    // Image column
    const imgCol = document.createElement('div');
    imgCol.classList.add('author-bio-image');
    const imgEl = cols[0] ? cols[0].querySelector('img, picture') : null;
    if (imgEl) {
      const img = imgEl.cloneNode(true);
      imgCol.appendChild(img);
    }

    // Text column
    const txtCol = document.createElement('div');
    txtCol.classList.add('author-bio-content');
    if (textCol) {
      const paragraphs = [...textCol.querySelectorAll('p')];
      paragraphs.forEach((p, pIndex) => {
        const el = p.cloneNode(true);
        if (pIndex === 0) el.classList.add('author-name');
        else if (pIndex === 1) el.classList.add('author-role');
        else el.classList.add('author-quote');
        txtCol.appendChild(el);
      });
    }

    grid.appendChild(imgCol);
    grid.appendChild(txtCol);
    panel.appendChild(grid);
    panelsContainer.appendChild(panel);
  });

  // Tab click handler
  tabNav.addEventListener('click', (e) => {
    const clickedTab = e.target.closest('.author-bio-tab');
    if (!clickedTab) return;

    // Deactivate all tabs
    tabNav.querySelectorAll('.author-bio-tab').forEach((tab) => {
      tab.setAttribute('aria-selected', 'false');
      tab.setAttribute('tabindex', '-1');
    });

    // Hide all panels
    panelsContainer.querySelectorAll('.author-bio-panel').forEach((panel) => {
      panel.setAttribute('hidden', '');
    });

    // Activate clicked tab
    clickedTab.setAttribute('aria-selected', 'true');
    clickedTab.setAttribute('tabindex', '0');

    // Show corresponding panel
    const panelId = clickedTab.getAttribute('aria-controls');
    const targetPanel = panelsContainer.querySelector(`#${panelId}`);
    if (targetPanel) targetPanel.removeAttribute('hidden');
  });

  // Keyboard navigation
  tabNav.addEventListener('keydown', (e) => {
    const tabs = [...tabNav.querySelectorAll('.author-bio-tab')];
    const currentIndex = tabs.indexOf(e.target);
    let newIndex;

    if (e.key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      newIndex = 0;
    } else if (e.key === 'End') {
      newIndex = tabs.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    tabs[newIndex].click();
    tabs[newIndex].focus();
  });

  // Replace block content
  block.textContent = '';
  block.appendChild(tabNav);
  block.appendChild(panelsContainer);
}
