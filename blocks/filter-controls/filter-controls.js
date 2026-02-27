export default function decorate(block) {
  // Extract content from the authored block rows
  const rows = [...block.children];
  if (!rows.length) return;

  const firstRow = rows[0];
  const cols = [...firstRow.children];

  // Get placeholder text and search icon from authored content
  const placeholderText = cols[0]?.textContent?.trim() || 'Search All Recipes…';
  const searchIconImg = cols[1]?.querySelector('img');

  // Clear block content
  block.textContent = '';

  // Build the search form
  const form = document.createElement('form');
  form.className = 'filter-controls-form';
  form.setAttribute('role', 'search');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (query) {
      // Navigate to search results or trigger search
      window.location.href = `${window.location.pathname}?search=${encodeURIComponent(query)}`;
    }
  });

  // Create input row wrapper
  const inputRow = document.createElement('div');
  inputRow.className = 'filter-controls-input-row';

  // Create text input
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'filter-controls-input';
  input.placeholder = placeholderText;
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('maxlength', '255');
  input.setAttribute('aria-label', 'Search');

  // Create search button
  const button = document.createElement('button');
  button.type = 'submit';
  button.className = 'filter-controls-button';
  button.title = 'Search';
  button.setAttribute('aria-label', 'Search');

  if (searchIconImg) {
    const icon = searchIconImg.cloneNode(true);
    icon.className = 'filter-controls-icon';
    button.appendChild(icon);
  } else {
    // Fallback: use SVG search icon
    button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
  }

  inputRow.appendChild(input);
  inputRow.appendChild(button);
  form.appendChild(inputRow);
  block.appendChild(form);
}
