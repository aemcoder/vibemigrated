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

    // Create tab button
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
      const panelContent = document.createElement('div');
      panelContent.className = 'creator-profile-content';

      // Find image and text divs in the content column
      const cellChildren = [...contentCol.children];

      cellChildren.forEach((cellChild) => {
        const pic = cellChild.querySelector('picture');
        const img = cellChild.querySelector('img');
        const hasImage = pic || img;
        const hasHeading = cellChild.querySelector('h1, h2, h3, h4, h5, h6');

        if (hasImage && !hasHeading) {
          // Image cell
          const imageWrapper = document.createElement('div');
          imageWrapper.className = 'creator-profile-image';
          if (pic) {
            imageWrapper.append(pic);
          } else if (img) {
            imageWrapper.append(img);
          }
          panelContent.append(imageWrapper);
        } else {
          // Text cell - contains h3 (name), p>em (role), p (quote)
          const textWrapper = document.createElement('div');
          textWrapper.className = 'creator-profile-text';

          // Name group: heading + role
          const nameGroup = document.createElement('div');
          nameGroup.className = 'creator-profile-name-group';

          const heading = cellChild.querySelector('h1, h2, h3, h4, h5, h6');
          if (heading) {
            const nameEl = document.createElement('div');
            nameEl.className = 'creator-profile-name';
            nameEl.textContent = heading.textContent;
            nameGroup.append(nameEl);
          }

          // Find role: a p with em inside
          const paragraphs = cellChild.querySelectorAll('p');
          paragraphs.forEach((p) => {
            const em = p.querySelector('em');
            if (em && p.textContent.trim() === em.textContent.trim()) {
              // This is the role paragraph
              const roleEl = document.createElement('div');
              roleEl.className = 'creator-profile-role';
              roleEl.textContent = em.textContent;
              nameGroup.append(roleEl);
            }
          });

          textWrapper.append(nameGroup);

          // Find quote: a p without em (or em doesn't match full text)
          paragraphs.forEach((p) => {
            const em = p.querySelector('em');
            if (!em || p.textContent.trim() !== em.textContent.trim()) {
              const quote = document.createElement('p');
              quote.className = 'creator-profile-quote';
              quote.textContent = p.textContent;
              textWrapper.append(quote);
            }
          });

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

  // Keyboard navigation
  tabList.addEventListener('keydown', (e) => {
    const tabs = [...tabList.querySelectorAll('.creator-profile-tab')];
    const currentIndex = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    let newIndex = currentIndex;

    if (e.key === 'ArrowRight') newIndex = (currentIndex + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') newIndex = 0;
    else if (e.key === 'End') newIndex = tabs.length - 1;
    else return;

    e.preventDefault();
    activateTab(newIndex);
    tabs[newIndex].focus();
  });

  // Replace block content
  block.textContent = '';
  block.append(tabList);
  block.append(panelsContainer);
}
