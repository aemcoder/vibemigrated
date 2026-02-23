export default function decorate(block) {
  const rows = [...block.children];
  const tabList = document.createElement('div');
  tabList.className = 'tabs-list';
  tabList.setAttribute('role', 'tablist');

  const tabPanels = document.createElement('div');
  tabPanels.className = 'tabs-panels';

  rows.forEach((row, i) => {
    const cols = [...row.children];
    const labelCol = cols[0];
    const contentCol = cols[1];

    // Create tab button
    const button = document.createElement('button');
    button.className = 'tabs-tab';
    button.setAttribute('role', 'tab');
    button.setAttribute('id', `tab-${i}`);
    button.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    button.setAttribute('aria-controls', `tabpanel-${i}`);
    button.setAttribute('tabindex', i === 0 ? '0' : '-1');
    button.innerHTML = labelCol.innerHTML;
    tabList.append(button);

    // Create tab panel
    const panel = document.createElement('div');
    panel.className = 'tabs-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('id', `tabpanel-${i}`);
    panel.setAttribute('aria-labelledby', `tab-${i}`);
    if (i !== 0) panel.hidden = true;
    panel.innerHTML = contentCol.innerHTML;
    tabPanels.append(panel);

    row.remove();
  });

  block.append(tabPanels);
  block.append(tabList);

  // Tab switching
  tabList.addEventListener('click', (e) => {
    const clickedTab = e.target.closest('.tabs-tab');
    if (!clickedTab) return;

    const tabs = tabList.querySelectorAll('.tabs-tab');
    const panels = tabPanels.querySelectorAll('.tabs-panel');

    tabs.forEach((tab) => {
      tab.setAttribute('aria-selected', 'false');
      tab.setAttribute('tabindex', '-1');
    });
    panels.forEach((panel) => { panel.hidden = true; });

    clickedTab.setAttribute('aria-selected', 'true');
    clickedTab.setAttribute('tabindex', '0');
    const targetId = clickedTab.getAttribute('aria-controls');
    const targetPanel = tabPanels.querySelector(`#${targetId}`);
    if (targetPanel) targetPanel.hidden = false;
  });

  // Keyboard navigation
  tabList.addEventListener('keydown', (e) => {
    const tabs = [...tabList.querySelectorAll('.tabs-tab')];
    const current = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    let next;
    if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    tabs[next].click();
    tabs[next].focus();
  });
}
