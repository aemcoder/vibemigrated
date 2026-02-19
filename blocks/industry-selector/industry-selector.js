export default function decorate(block) {
  const rows = [...block.children];
  const tabsData = [];
  let imageHTML = '';

  rows.forEach((row) => {
    const cols = [...row.children];
    // Check if this is an image-only row (single cell with img/picture)
    const img = row.querySelector('img');
    const pic = row.querySelector('picture');
    if ((img || pic) && cols.length === 1 && !imageHTML) {
      imageHTML = cols[0].innerHTML;
      return;
    }
    // Otherwise treat as a tab row: col[0] = label, col[1] = content
    if (cols.length >= 2) {
      const label = cols[0].textContent.trim();
      if (label) {
        tabsData.push({
          label,
          content: cols[1].innerHTML,
        });
      }
    }
  });

  // Clear block and rebuild
  block.textContent = '';

  // Main layout wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'industry-selector-layout';

  // Left: Image section
  if (imageHTML) {
    const imageSection = document.createElement('div');
    imageSection.className = 'industry-selector-image';
    imageSection.innerHTML = imageHTML;
    wrapper.appendChild(imageSection);
  }

  // Right: Content section
  const contentSection = document.createElement('div');
  contentSection.className = 'industry-selector-content';

  // Eyebrow
  const eyebrow = document.createElement('div');
  eyebrow.className = 'industry-selector-eyebrow';
  eyebrow.textContent = 'Industries we serve';

  // Dropdown
  const dropdown = document.createElement('div');
  dropdown.className = 'industry-selector-dropdown';

  const dropdownHeader = document.createElement('button');
  dropdownHeader.className = 'dropdown-header';
  dropdownHeader.setAttribute('aria-expanded', 'false');
  dropdownHeader.setAttribute('aria-haspopup', 'listbox');
  dropdownHeader.type = 'button';

  const selectedText = document.createElement('span');
  selectedText.className = 'dropdown-selected';
  selectedText.textContent = tabsData.length > 0 ? tabsData[0].label : '';

  const arrow = document.createElement('span');
  arrow.className = 'dropdown-arrow';

  dropdownHeader.append(selectedText, arrow);

  const dropdownList = document.createElement('ul');
  dropdownList.className = 'dropdown-list';
  dropdownList.setAttribute('role', 'listbox');

  // Panels container
  const panels = document.createElement('div');
  panels.className = 'industry-selector-panels';

  tabsData.forEach((tab, index) => {
    // Dropdown option
    const option = document.createElement('li');
    option.className = 'dropdown-option';
    option.textContent = tab.label;
    option.dataset.index = index;
    option.setAttribute('role', 'option');
    if (index === 0) option.classList.add('selected');
    dropdownList.appendChild(option);

    // Content panel
    const panel = document.createElement('div');
    panel.className = 'industry-selector-panel';
    panel.innerHTML = tab.content;
    if (index !== 0) panel.style.display = 'none';
    panels.appendChild(panel);
  });

  dropdown.append(dropdownHeader, dropdownList);

  // Toggle dropdown
  dropdownHeader.addEventListener('click', () => {
    const isOpen = dropdown.classList.toggle('open');
    dropdownHeader.setAttribute('aria-expanded', isOpen);
  });

  // Select option
  dropdownList.addEventListener('click', (e) => {
    const option = e.target.closest('.dropdown-option');
    if (!option) return;

    const idx = parseInt(option.dataset.index, 10);
    selectedText.textContent = option.textContent;

    // Update selected state
    dropdownList.querySelectorAll('.dropdown-option').forEach((o) => o.classList.remove('selected'));
    option.classList.add('selected');

    // Switch panels
    panels.querySelectorAll('.industry-selector-panel').forEach((p, i) => {
      p.style.display = i === idx ? '' : 'none';
    });

    // Close dropdown
    dropdown.classList.remove('open');
    dropdownHeader.setAttribute('aria-expanded', 'false');
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
      dropdownHeader.setAttribute('aria-expanded', 'false');
    }
  });

  // Assemble
  contentSection.append(eyebrow, dropdown, panels);
  wrapper.appendChild(contentSection);
  block.appendChild(wrapper);
}
