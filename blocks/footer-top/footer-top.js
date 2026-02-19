export default function decorate(block) {
  const rows = [...block.children];

  // First row: 4 link columns
  if (rows[0]) {
    rows[0].classList.add('footer-top-links');
    const cols = [...rows[0].children];
    cols.forEach((col, i) => {
      col.classList.add('footer-top-column');
      col.classList.add(`footer-top-column-${i + 1}`);
    });

    // Add search box inside the link grid area (top right)
    const searchDiv = document.createElement('div');
    searchDiv.classList.add('footer-top-search');
    searchDiv.innerHTML = `
      <input type="text" placeholder="Search" class="footer-top-search-input" enterkeyhint="done" />
    `;
    rows[0].appendChild(searchDiv);
  }

  // Second row: disclaimer
  if (rows[1]) {
    rows[1].classList.add('footer-top-disclaimer');
  }

  // Un-button all EDS-decorated links
  block.querySelectorAll('a.button').forEach((a) => {
    a.classList.remove('button', 'primary', 'secondary');
    const container = a.closest('.button-container');
    if (container) {
      const p = document.createElement('p');
      p.innerHTML = container.innerHTML;
      container.replaceWith(p);
    }
  });
}
