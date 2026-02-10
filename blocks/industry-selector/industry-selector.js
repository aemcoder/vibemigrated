/**
 * Industry Selector Block
 * Displays case studies organized by industry with a dropdown selector
 * and a side-by-side layout (image | content)
 */
export default function decorate(block) {
  // Extract all rows from the block
  const rows = [...block.children];
  if (rows.length === 0) return;

  // First row contains the image
  const imageRow = rows[0];
  const imageCell = imageRow?.querySelector('picture') || imageRow?.querySelector('img');

  // Remaining rows are industry case studies
  const industryRows = rows.slice(1);

  // Build the industry data from rows
  const industries = industryRows.map((row) => {
    const cols = [...row.children];
    // Column 1: Industry name
    // Column 2: Content (case study details)
    const industryName = cols[0]?.textContent?.trim() || 'Industry';
    const content = cols[1]?.innerHTML || '';

    return { name: industryName, content };
  });

  // Clear the block
  block.innerHTML = '';

  // Create the main container structure
  const container = document.createElement('div');
  container.className = 'industry-selector-container';

  // Image section (left side)
  const imageSection = document.createElement('div');
  imageSection.className = 'industry-selector-image-section';
  if (imageCell) {
    const picture = imageCell.closest('picture') || imageCell;
    imageSection.appendChild(picture.cloneNode(true));
  }

  // Content section (right side)
  const contentSection = document.createElement('div');
  contentSection.className = 'industry-selector-content-section';

  // Eyebrow text
  const eyebrow = document.createElement('div');
  eyebrow.className = 'industry-selector-eyebrow';
  eyebrow.textContent = 'Industries we serve';
  contentSection.appendChild(eyebrow);

  // Dropdown container
  const dropdownContainer = document.createElement('div');
  dropdownContainer.className = 'industry-selector-dropdown-container';

  const dropdownHeader = document.createElement('div');
  dropdownHeader.className = 'industry-selector-dropdown-header';
  dropdownHeader.setAttribute('role', 'button');
  dropdownHeader.setAttribute('tabindex', '0');
  dropdownHeader.setAttribute('aria-expanded', 'false');
  dropdownHeader.setAttribute('aria-haspopup', 'listbox');

  const selectedOption = document.createElement('span');
  selectedOption.className = 'industry-selector-selected';
  selectedOption.textContent = industries[0]?.name || 'Select Industry';

  const arrow = document.createElement('span');
  arrow.className = 'industry-selector-arrow';

  dropdownHeader.appendChild(selectedOption);
  dropdownHeader.appendChild(arrow);

  const dropdownList = document.createElement('div');
  dropdownList.className = 'industry-selector-dropdown-list';
  dropdownList.setAttribute('role', 'listbox');
  dropdownList.hidden = true;

  industries.forEach((industry, index) => {
    const option = document.createElement('div');
    option.className = 'industry-selector-option';
    option.setAttribute('role', 'option');
    option.setAttribute('data-index', index);
    option.textContent = industry.name;
    if (index === 0) option.classList.add('selected');
    dropdownList.appendChild(option);
  });

  dropdownContainer.appendChild(dropdownHeader);
  dropdownContainer.appendChild(dropdownList);
  contentSection.appendChild(dropdownContainer);

  // Case study content area
  const caseStudyContainer = document.createElement('div');
  caseStudyContainer.className = 'industry-selector-case-study';

  industries.forEach((industry, index) => {
    const item = document.createElement('div');
    item.className = 'industry-selector-item';
    item.setAttribute('data-index', index);
    item.innerHTML = industry.content;
    if (index !== 0) item.hidden = true;
    caseStudyContainer.appendChild(item);
  });

  contentSection.appendChild(caseStudyContainer);

  // Assemble the container
  container.appendChild(imageSection);
  container.appendChild(contentSection);
  block.appendChild(container);

  // Event handlers
  const toggleDropdown = (show) => {
    dropdownList.hidden = !show;
    dropdownHeader.setAttribute('aria-expanded', String(show));
    dropdownHeader.classList.toggle('open', show);
  };

  const selectIndustry = (index) => {
    // Update selected text
    selectedOption.textContent = industries[index].name;

    // Update dropdown options
    dropdownList.querySelectorAll('.industry-selector-option').forEach((opt, i) => {
      opt.classList.toggle('selected', i === index);
    });

    // Show/hide case study items
    caseStudyContainer.querySelectorAll('.industry-selector-item').forEach((item, i) => {
      item.hidden = i !== index;
    });

    toggleDropdown(false);
  };

  // Dropdown toggle
  dropdownHeader.addEventListener('click', () => {
    toggleDropdown(dropdownList.hidden);
  });

  // Keyboard support for dropdown
  dropdownHeader.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDropdown(dropdownList.hidden);
    } else if (e.key === 'Escape') {
      toggleDropdown(false);
    }
  });

  // Option selection
  dropdownList.addEventListener('click', (e) => {
    const option = e.target.closest('.industry-selector-option');
    if (option) {
      const index = parseInt(option.getAttribute('data-index'), 10);
      selectIndustry(index);
    }
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!dropdownContainer.contains(e.target)) {
      toggleDropdown(false);
    }
  });
}
