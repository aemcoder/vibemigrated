function toClassName(name) {
  return typeof name === 'string'
    ? name
      .toLowerCase()
      .replace(/[^0-9a-z]/gi, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
    : '';
}

function hasWrapper(el) {
  return !!el.firstElementChild && window.getComputedStyle(el.firstElementChild).display === 'block';
}

export default async function decorate(block) {
  const tablist = document.createElement('div');
  tablist.className = 'benefits-tabs-tablist';
  tablist.setAttribute('role', 'tablist');

  const tabs = [...block.children].map((child) => child.firstElementChild.textContent.trim());

  tabs.forEach((label, i) => {
    const tabId = toClassName(label);

    // Create tab button
    const button = document.createElement('button');
    button.className = 'benefits-tabs-tab';
    button.id = `tab-${tabId}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `tabpanel-${tabId}`);
    button.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    button.setAttribute('tabindex', i === 0 ? '0' : '-1');
    button.textContent = label;
    button.addEventListener('click', () => {
      // Deselect all
      tablist.querySelectorAll('[role="tab"]').forEach((tab) => {
        tab.setAttribute('aria-selected', 'false');
        tab.setAttribute('tabindex', '-1');
      });
      block.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
        panel.setAttribute('aria-hidden', 'true');
      });
      // Select clicked
      button.setAttribute('aria-selected', 'true');
      button.setAttribute('tabindex', '0');
      block.querySelector(`#tabpanel-${tabId}`).setAttribute('aria-hidden', 'false');
    });
    tablist.append(button);

    // Create panel
    const row = block.children[i];
    const panel = row.children[1];
    panel.className = 'benefits-tabs-panel';
    panel.id = `tabpanel-${tabId}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${tabId}`);
    panel.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
    if (!hasWrapper(panel)) {
      const wrapper = document.createElement('div');
      wrapper.className = 'benefits-tabs-panel-content';
      while (panel.firstChild) wrapper.append(panel.firstChild);
      panel.append(wrapper);
    }

    // Remove original row structure, just keep the panel
    row.replaceWith(panel);
  });

  block.prepend(tablist);
}
