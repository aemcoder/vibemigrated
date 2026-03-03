export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // Create tab list
  const tabList = document.createElement('div');
  tabList.className = 'profile-card-tabs';
  tabList.setAttribute('role', 'tablist');

  // Create panels container
  const panelsContainer = document.createElement('div');
  panelsContainer.className = 'profile-card-panels';

  rows.forEach((row, index) => {
    const cols = [...row.children];
    const label = cols[0]?.textContent?.trim() || `Tab ${index + 1}`;
    const content = cols[1];

    // Create tab button
    const tab = document.createElement('button');
    tab.className = 'profile-card-tab';
    tab.textContent = label;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    tab.setAttribute('aria-controls', `profile-panel-${index}`);
    tab.setAttribute('id', `profile-tab-${index}`);
    tab.setAttribute('tabindex', index === 0 ? '0' : '-1');
    tabList.append(tab);

    // Create panel
    const panel = document.createElement('div');
    panel.className = 'profile-card-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('id', `profile-panel-${index}`);
    panel.setAttribute('aria-labelledby', `profile-tab-${index}`);
    if (index !== 0) panel.hidden = true;

    if (content) {
      // Separate image from text content
      const children = [...content.children];
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'profile-card-image';
      const textWrapper = document.createElement('div');
      textWrapper.className = 'profile-card-content';

      children.forEach((child) => {
        const img = child.querySelector('img') || (child.tagName === 'IMG' ? child : null);
        const picture = child.querySelector('picture') || (child.tagName === 'PICTURE' ? child : null);
        if (img || picture) {
          imageWrapper.append(picture || img);
        } else {
          textWrapper.append(child);
        }
      });

      panel.append(imageWrapper, textWrapper);
    }

    panelsContainer.append(panel);
    row.remove();
  });

  block.append(tabList, panelsContainer);

  // Tab click handling
  tabList.addEventListener('click', (e) => {
    const clickedTab = e.target.closest('.profile-card-tab');
    if (!clickedTab) return;

    // Deactivate all
    tabList.querySelectorAll('.profile-card-tab').forEach((t) => {
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
    });
    panelsContainer.querySelectorAll('.profile-card-panel').forEach((p) => {
      p.hidden = true;
    });

    // Activate clicked
    clickedTab.setAttribute('aria-selected', 'true');
    clickedTab.setAttribute('tabindex', '0');
    const panelId = clickedTab.getAttribute('aria-controls');
    const panel = document.getElementById(panelId);
    if (panel) panel.hidden = false;
  });

  // Keyboard navigation
  tabList.addEventListener('keydown', (e) => {
    const tabs = [...tabList.querySelectorAll('.profile-card-tab')];
    const currentIndex = tabs.indexOf(document.activeElement);
    let newIndex;

    if (e.key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      newIndex = 0;
    } else if (e.key === 'End') {
      newIndex = tabs.length - 1;
    }

    if (newIndex !== undefined) {
      e.preventDefault();
      tabs[newIndex].focus();
      tabs[newIndex].click();
    }
  });
}
