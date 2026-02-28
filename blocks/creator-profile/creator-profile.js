export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  // Create tab navigation
  const tabList = document.createElement('div');
  tabList.className = 'creator-profile-tabs';
  tabList.setAttribute('role', 'tablist');

  // Create tab panels container
  const panelsContainer = document.createElement('div');
  panelsContainer.className = 'creator-profile-panels';

  rows.forEach((row, i) => {
    const cols = [...row.children];
    const labelCol = cols[0];
    const contentCol = cols[1];

    // Create tab button from label column
    const tabBtn = document.createElement('button');
    tabBtn.className = 'creator-profile-tab';
    tabBtn.setAttribute('role', 'tab');
    tabBtn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    tabBtn.setAttribute('aria-controls', `creator-panel-${i}`);
    tabBtn.setAttribute('tabindex', i === 0 ? '0' : '-1');
    tabBtn.id = `creator-tab-${i}`;
    tabBtn.textContent = labelCol ? labelCol.textContent.trim() : `Tab ${i + 1}`;
    tabBtn.addEventListener('click', () => activateTab(i));
    tabList.append(tabBtn);

    // Create panel
    const panel = document.createElement('div');
    panel.className = 'creator-profile-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `creator-tab-${i}`);
    panel.id = `creator-panel-${i}`;
    panel.hidden = i !== 0;

    if (contentCol) {
      const innerDivs = [...contentCol.children];
      const panelContent = document.createElement('div');
      panelContent.className = 'creator-profile-content';

      innerDivs.forEach((div) => {
        // Check if this div contains an image or picture element
        const pic = div.querySelector('picture');
        const img = div.querySelector('img');
        if (pic || (img && !div.querySelector('strong'))) {
          const imageWrapper = document.createElement('div');
          imageWrapper.className = 'creator-profile-image';
          // Keep the picture element (EDS wraps img in picture)
          if (pic) {
            imageWrapper.append(pic);
          } else if (img) {
            imageWrapper.append(img);
          }
          panelContent.append(imageWrapper);
        } else {
          const textWrapper = document.createElement('div');
          textWrapper.className = 'creator-profile-text';
          textWrapper.innerHTML = div.innerHTML;
          panelContent.append(textWrapper);
        }
      });

      panel.append(panelContent);
    }

    panelsContainer.append(panel);
  });

  function activateTab(index) {
    tabList.querySelectorAll('.creator-profile-tab').forEach((btn, bi) => {
      btn.setAttribute('aria-selected', bi === index ? 'true' : 'false');
      btn.setAttribute('tabindex', bi === index ? '0' : '-1');
    });
    panelsContainer.querySelectorAll('.creator-profile-panel').forEach((p, pi) => {
      p.hidden = pi !== index;
    });
  }

  // Replace block content
  block.textContent = '';
  block.append(tabList);
  block.append(panelsContainer);
}
