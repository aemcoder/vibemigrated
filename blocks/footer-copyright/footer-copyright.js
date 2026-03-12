export default function decorate(block) {
  // Find all rows in the block
  const rows = [...block.children];

  // First row: links list
  const linksRow = rows[0];
  if (linksRow) {
    linksRow.classList.add('footer-copyright-links');
    // Flatten the links into an inline list
    const links = linksRow.querySelectorAll('a');
    if (links.length > 0) {
      const linkList = document.createElement('ul');
      linkList.classList.add('footer-copyright-link-list');
      links.forEach((link) => {
        const li = document.createElement('li');
        li.appendChild(link.cloneNode(true));
        linkList.appendChild(li);
      });
      linksRow.innerHTML = '';
      linksRow.appendChild(linkList);
    }
  }

  // Second row: copyright text
  const copyrightRow = rows[1];
  if (copyrightRow) {
    copyrightRow.classList.add('footer-copyright-notice');
  }
}
