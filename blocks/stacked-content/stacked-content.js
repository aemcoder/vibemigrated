export default function decorate(block) {
  // Get all content rows (each row is a tab panel)
  const rows = [...block.children];
  if (rows.length === 0) return;

  // Create tabs container
  const tabsNav = document.createElement('div');
  tabsNav.className = 'stacked-content-tabs';
  tabsNav.setAttribute('role', 'tablist');
  tabsNav.setAttribute('aria-label', 'Content tabs');

  // Create panels container
  const panelsContainer = document.createElement('div');
  panelsContainer.className = 'stacked-content-panels';

  rows.forEach((row, index) => {
    const cols = [...row.children];
    const tabNumber = String(index + 1).padStart(2, '0');
    const panelId = `stacked-panel-${index}`;
    const tabId = `stacked-tab-${index}`;

    // Create tab button
    const tabButton = document.createElement('button');
    tabButton.className = 'stacked-content-tab';
    tabButton.setAttribute('role', 'tab');
    tabButton.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    tabButton.setAttribute('aria-controls', panelId);
    tabButton.setAttribute('id', tabId);
    tabButton.setAttribute('tabindex', index === 0 ? '0' : '-1');
    tabButton.innerHTML = `<span class="stacked-content-tab-number">${tabNumber}</span>`;

    tabButton.addEventListener('click', () => {
      // Update all tabs
      tabsNav.querySelectorAll('.stacked-content-tab').forEach((tab, i) => {
        const isSelected = i === index;
        tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      });

      // Update all panels
      panelsContainer.querySelectorAll('.stacked-content-panel').forEach((panel, i) => {
        const isActive = i === index;
        panel.hidden = !isActive;
        panel.setAttribute('aria-hidden', !isActive ? 'true' : 'false');
      });
    });

    tabsNav.appendChild(tabButton);

    // Create panel
    const panel = document.createElement('article');
    panel.className = 'stacked-content-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabId);
    panel.setAttribute('id', panelId);
    panel.setAttribute('tabindex', '0');
    panel.hidden = index !== 0;
    panel.setAttribute('aria-hidden', index !== 0 ? 'true' : 'false');

    // Panel grid layout
    const panelGrid = document.createElement('div');
    panelGrid.className = 'stacked-content-panel-grid';

    // Content section
    const contentSection = document.createElement('div');
    contentSection.className = 'stacked-content-content';

    // Media section
    const mediaSection = document.createElement('div');
    mediaSection.className = 'stacked-content-media';

    // Add decorative accent element
    const accentTeal = document.createElement('div');
    accentTeal.className = 'stacked-content-accent-teal';
    mediaSection.appendChild(accentTeal);

    // Process columns
    cols.forEach((col, colIndex) => {
      if (colIndex === 0) {
        // First column: content (heading, description, CTA)
        contentSection.innerHTML = col.innerHTML;
        // Style the CTA links
        contentSection.querySelectorAll('a').forEach((link) => {
          link.classList.add('stacked-content-cta');
        });
      } else if (colIndex === 1) {
        // Second column: image
        const picture = col.querySelector('picture');
        if (picture) {
          mediaSection.appendChild(picture.cloneNode(true));
        } else {
          const img = col.querySelector('img');
          if (img) {
            mediaSection.appendChild(img.cloneNode(true));
          }
        }
      }
    });

    panelGrid.appendChild(contentSection);
    panelGrid.appendChild(mediaSection);
    panel.appendChild(panelGrid);
    panelsContainer.appendChild(panel);
  });

  // Clear block and rebuild
  block.textContent = '';
  block.appendChild(tabsNav);
  block.appendChild(panelsContainer);
}
