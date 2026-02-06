/**
 * Stacked Content Block
 * A tabbed content component with numbered tabs, images, and text panels
 */
export default function decorate(block) {
  const panels = [...block.children];
  const panelsContainer = document.createElement('div');
  panelsContainer.className = 'stacked-content-panels';

  // Create shared tab list
  const tabList = document.createElement('div');
  tabList.className = 'stacked-content-tabs';
  tabList.setAttribute('role', 'tablist');
  tabList.setAttribute('aria-label', 'Content tabs');

  panels.forEach((row, index) => {
    const tabNumber = String(index + 1).padStart(2, '0');

    // Create tab button
    const tab = document.createElement('button');
    tab.className = 'stacked-content-tab';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    tab.setAttribute('aria-controls', `stacked-panel-${index}`);
    tab.setAttribute('id', `stacked-tab-${index}`);
    tab.setAttribute('tabindex', index === 0 ? '0' : '-1');
    tab.innerHTML = `<span class="stacked-content-tab-number">${tabNumber}</span>`;
    tabList.appendChild(tab);
  });

  panels.forEach((row, index) => {
    const cells = [...row.children];

    // Create panel
    const panel = document.createElement('article');
    panel.className = 'stacked-content-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('id', `stacked-panel-${index}`);
    panel.setAttribute('aria-labelledby', `stacked-tab-${index}`);
    panel.setAttribute('tabindex', '0');

    if (index !== 0) {
      panel.setAttribute('hidden', '');
      panel.setAttribute('aria-hidden', 'true');
    }

    // Build panel grid structure
    const panelGrid = document.createElement('div');
    panelGrid.className = 'stacked-content-panel-grid';

    // Content area (left side)
    const content = document.createElement('div');
    content.className = 'stacked-content-content';

    // Clone tablist for this panel
    const tabListClone = tabList.cloneNode(true);
    tabListClone.querySelectorAll('.stacked-content-tab').forEach((tab, tabIdx) => {
      tab.setAttribute('aria-selected', tabIdx === index ? 'true' : 'false');
      tab.setAttribute('tabindex', tabIdx === index ? '0' : '-1');
      tab.addEventListener('click', () => selectTab(block, tabIdx));
    });
    content.appendChild(tabListClone);

    // Media area (right side)
    const media = document.createElement('div');
    media.className = 'stacked-content-media';

    // Process cells - [image, content]
    if (cells.length >= 2) {
      // First cell is image
      const imgCell = cells[0];
      const picture = imgCell.querySelector('picture');
      const img = imgCell.querySelector('img');
      if (picture) {
        const imageWrap = document.createElement('div');
        imageWrap.className = 'stacked-content-image-wrap';
        imageWrap.appendChild(picture.cloneNode(true));
        media.appendChild(imageWrap);
      } else if (img) {
        const imageWrap = document.createElement('div');
        imageWrap.className = 'stacked-content-image-wrap';
        imageWrap.appendChild(img.cloneNode(true));
        media.appendChild(imageWrap);
      }

      // Second cell is content (heading, description, CTA)
      const contentCell = cells[1];

      // Get heading
      const heading = contentCell.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) {
        const title = heading.cloneNode(true);
        title.className = 'stacked-content-title';
        content.appendChild(title);
      }

      // Get description paragraphs (excluding CTA links)
      const desc = document.createElement('div');
      desc.className = 'stacked-content-desc';

      const paragraphs = contentCell.querySelectorAll('p');
      let ctaLink = null;

      paragraphs.forEach((p) => {
        const link = p.querySelector('a');
        // Check if paragraph contains only a link (CTA)
        if (link && p.textContent.trim() === link.textContent.trim()) {
          ctaLink = link;
        } else {
          desc.appendChild(p.cloneNode(true));
        }
      });

      if (desc.children.length > 0) {
        content.appendChild(desc);
      }

      // Add CTA at the end
      if (ctaLink) {
        const cta = ctaLink.cloneNode(true);
        cta.className = 'stacked-content-cta';
        content.appendChild(cta);
      }
    }

    panelGrid.appendChild(content);
    panelGrid.appendChild(media);
    panel.appendChild(panelGrid);
    panelsContainer.appendChild(panel);

    // Remove original row
    row.remove();
  });

  block.appendChild(panelsContainer);

  // Add click handlers
  block.querySelectorAll('.stacked-content-tab').forEach((tab) => {
    tab.addEventListener('click', (e) => {
      const tabIndex = parseInt(tab.getAttribute('id').split('-').pop(), 10);
      selectTab(block, tabIndex);
    });
  });
}

function selectTab(block, index) {
  const tabs = block.querySelectorAll('.stacked-content-tab');
  const panels = block.querySelectorAll('.stacked-content-panel');
  const numPanels = panels.length;

  tabs.forEach((tab) => {
    const tabIndex = parseInt(tab.getAttribute('id').split('-').pop(), 10);
    const isSelected = tabIndex === index;
    tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    tab.setAttribute('tabindex', isSelected ? '0' : '-1');
  });

  panels.forEach((panel, i) => {
    if (i === index) {
      panel.removeAttribute('hidden');
      panel.setAttribute('aria-hidden', 'false');
    } else {
      panel.setAttribute('hidden', '');
      panel.setAttribute('aria-hidden', 'true');
    }
  });
}
