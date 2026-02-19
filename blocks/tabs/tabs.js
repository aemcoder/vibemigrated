export default function decorate(block) {
  // Create tab list
  const tablist = document.createElement('div');
  tablist.className = 'tabs-list';
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'Tabs');

  // Create panels container
  const panelsContainer = document.createElement('div');
  panelsContainer.className = 'tabs-panels';

  // Process each row from the block table
  const rows = [...block.children];
  rows.forEach((row, i) => {
    const cols = [...row.children];
    const label = cols[0]?.textContent?.trim() || `${String(i + 1).padStart(2, '0')}`;
    const content = cols[1];

    // Create tab button
    const tab = document.createElement('button');
    tab.className = 'tabs-tab';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    tab.setAttribute('aria-controls', `tabpanel-${i}`);
    tab.setAttribute('id', `tab-${i}`);
    tab.setAttribute('tabindex', i === 0 ? '0' : '-1');
    tab.innerHTML = `<span class="tabs-tab-number">${label}</span>`;
    tablist.append(tab);

    // Create panel
    const panel = document.createElement('div');
    panel.className = 'tabs-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('id', `tabpanel-${i}`);
    panel.setAttribute('aria-labelledby', `tab-${i}`);
    if (i !== 0) panel.setAttribute('hidden', '');

    if (content) {
      // Find image (could be <picture> from EDS decoration or raw <img>)
      const picture = content.querySelector('picture') || content.querySelector('img');

      const textWrapper = document.createElement('div');
      textWrapper.className = 'tabs-panel-text';

      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'tabs-panel-image';

      // Move picture/img to image wrapper
      if (picture) {
        imageWrapper.append(picture);
      }

      // Move remaining content to text wrapper — skip empty <p> wrappers and button containers
      [...content.children].forEach((child) => {
        // Skip empty picture wrappers left behind
        if (child.tagName === 'P' && child.children.length === 0 && !child.textContent.trim()) return;
        textWrapper.append(child);
      });

      // Unwrap links from .button-container if EDS wrapped them
      textWrapper.querySelectorAll('.button-container').forEach((bc) => {
        const link = bc.querySelector('a');
        if (link) {
          link.classList.remove('button', 'primary', 'secondary');
          link.classList.add('tabs-cta');
          bc.replaceWith(link);
        }
      });

      // Also handle standalone a.button links
      textWrapper.querySelectorAll('a.button').forEach((link) => {
        link.classList.remove('button', 'primary', 'secondary');
        link.classList.add('tabs-cta');
      });

      panel.append(textWrapper);
      panel.append(imageWrapper);
    }

    panelsContainer.append(panel);
    row.remove();
  });

  // Tab click handler
  tablist.addEventListener('click', (e) => {
    const clickedTab = e.target.closest('.tabs-tab');
    if (!clickedTab) return;

    tablist.querySelectorAll('.tabs-tab').forEach((t) => {
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
    });

    clickedTab.setAttribute('aria-selected', 'true');
    clickedTab.setAttribute('tabindex', '0');

    const panelId = clickedTab.getAttribute('aria-controls');
    panelsContainer.querySelectorAll('.tabs-panel').forEach((p) => {
      p.hidden = p.id !== panelId;
    });
  });

  // Keyboard navigation
  tablist.addEventListener('keydown', (e) => {
    const tabs = [...tablist.querySelectorAll('.tabs-tab')];
    const currentIndex = tabs.indexOf(document.activeElement);
    let newIndex;

    if (e.key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else {
      return;
    }

    e.preventDefault();
    tabs[newIndex].click();
    tabs[newIndex].focus();
  });

  block.append(tablist);
  block.append(panelsContainer);
}
