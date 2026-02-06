export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row contains the image
  const imageRow = rows[0];
  const imageCol = imageRow.querySelector('picture') ? imageRow : null;

  // Build structure
  const container = document.createElement('div');
  container.className = 'industry-selector-container';

  // Image section
  const imgSection = document.createElement('div');
  imgSection.className = 'industry-selector-img-section';
  if (imageCol) {
    const picture = imageCol.querySelector('picture');
    if (picture) {
      const imgWrapper = document.createElement('div');
      imgWrapper.className = 'industry-selector-image';
      imgWrapper.appendChild(picture.cloneNode(true));
      imgSection.appendChild(imgWrapper);
    }
  }

  // Content section
  const contentSection = document.createElement('div');
  contentSection.className = 'industry-selector-content-section';

  // Eyebrow text
  const eyebrow = document.createElement('div');
  eyebrow.className = 'industry-selector-eyebrow';
  eyebrow.textContent = 'Industries we serve';
  contentSection.appendChild(eyebrow);

  // Dropdown container
  const dropdownContainer = document.createElement('div');
  dropdownContainer.className = 'dropdown-container';

  const dropdownHeader = document.createElement('div');
  dropdownHeader.className = 'dropdown-header';

  const selectedOption = document.createElement('span');
  selectedOption.className = 'selected-option';

  const arrow = document.createElement('span');
  arrow.className = 'dropdown-arrow';

  dropdownHeader.appendChild(selectedOption);
  dropdownHeader.appendChild(arrow);

  const dropdownList = document.createElement('div');
  dropdownList.className = 'dropdown-list';

  dropdownContainer.appendChild(dropdownHeader);
  dropdownContainer.appendChild(dropdownList);
  contentSection.appendChild(dropdownContainer);

  // Content panels container
  const panelsContainer = document.createElement('div');
  panelsContainer.className = 'industry-panels';

  // Process content rows (skip image row)
  const contentRows = imageCol ? rows.slice(1) : rows;
  const industries = [];

  contentRows.forEach((row, index) => {
    const cols = [...row.children];
    if (cols.length < 2) return;

    const industryName = cols[0].textContent.trim();
    industries.push(industryName);

    // Create dropdown option
    const option = document.createElement('div');
    option.className = 'dropdown-option';
    option.textContent = industryName;
    option.dataset.index = index;
    dropdownList.appendChild(option);

    // Create content panel
    const panel = document.createElement('div');
    panel.className = 'industry-panel';
    panel.dataset.index = index;

    // Extract content from second column
    const contentCol = cols[1];

    // Look for structured content: case study label, company name, title, description, CTA
    const textContent = document.createElement('div');
    textContent.className = 'industry-selector-text-section';

    // Parse content - could be paragraphs or structured divs
    const paragraphs = contentCol.querySelectorAll('p');
    const links = contentCol.querySelectorAll('a');

    if (paragraphs.length >= 3) {
      // Structured content: label, company, title, description
      const label = document.createElement('div');
      label.className = 'industry-selector-label';
      label.textContent = paragraphs[0]?.textContent.trim() || '';

      const company = document.createElement('div');
      company.className = 'industry-selector-company';
      company.textContent = paragraphs[1]?.textContent.trim() || '';

      const title = document.createElement('div');
      title.className = 'industry-selector-title';
      title.textContent = paragraphs[2]?.textContent.trim() || '';

      const description = document.createElement('div');
      description.className = 'industry-selector-description';
      // Combine remaining paragraphs for description
      const descParagraphs = [...paragraphs].slice(3);
      description.innerHTML = descParagraphs.map((p) => p.outerHTML).join('');

      textContent.appendChild(label);
      textContent.appendChild(company);
      textContent.appendChild(title);
      textContent.appendChild(description);
    } else {
      // Simpler content structure
      textContent.innerHTML = contentCol.innerHTML;
    }

    // Add CTA if present
    if (links.length > 0) {
      const ctaContainer = document.createElement('div');
      ctaContainer.className = 'industry-selector-cta';
      links.forEach((link) => {
        const cta = link.cloneNode(true);
        cta.className = 'industry-selector-cta-link';
        ctaContainer.appendChild(cta);
      });
      textContent.appendChild(ctaContainer);
    }

    panel.appendChild(textContent);
    panelsContainer.appendChild(panel);
  });

  contentSection.appendChild(panelsContainer);

  // Set initial state
  if (industries.length > 0) {
    selectedOption.textContent = industries[0];
    const firstPanel = panelsContainer.querySelector('.industry-panel');
    if (firstPanel) firstPanel.classList.add('active');
    const firstOption = dropdownList.querySelector('.dropdown-option');
    if (firstOption) firstOption.classList.add('active');
  }

  // Dropdown functionality
  dropdownHeader.addEventListener('click', () => {
    dropdownContainer.classList.toggle('open');
  });

  dropdownList.addEventListener('click', (e) => {
    const option = e.target.closest('.dropdown-option');
    if (!option) return;

    const index = option.dataset.index;
    selectedOption.textContent = option.textContent;

    // Update active states
    dropdownList.querySelectorAll('.dropdown-option').forEach((opt) => opt.classList.remove('active'));
    option.classList.add('active');

    panelsContainer.querySelectorAll('.industry-panel').forEach((panel) => panel.classList.remove('active'));
    const targetPanel = panelsContainer.querySelector(`.industry-panel[data-index="${index}"]`);
    if (targetPanel) targetPanel.classList.add('active');

    dropdownContainer.classList.remove('open');
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!dropdownContainer.contains(e.target)) {
      dropdownContainer.classList.remove('open');
    }
  });

  // Assemble final structure
  container.appendChild(imgSection);
  container.appendChild(contentSection);

  block.textContent = '';
  block.appendChild(container);
}
