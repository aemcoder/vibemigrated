export default function decorate(block) {
  const rows = [...block.children];

  // First row: 4 link columns
  if (rows[0]) {
    rows[0].classList.add('footer-top-links');
    const cols = [...rows[0].children];
    cols.forEach((col) => {
      col.classList.add('footer-top-column');
    });
  }

  // Second row: disclaimer
  if (rows[1]) {
    rows[1].classList.add('footer-top-disclaimer');
  }

  // Add search box at the top
  const searchRow = document.createElement('div');
  searchRow.classList.add('footer-top-search');
  searchRow.innerHTML = `
    <div class="footer-top-search-wrapper">
      <input type="text" placeholder="Search" class="footer-top-search-input" enterkeyhint="done" />
      <span class="footer-top-search-submit"></span>
    </div>
  `;
  block.prepend(searchRow);
}
