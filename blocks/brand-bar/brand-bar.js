/**
 * Brand Bar block
 * Each row = one brand tile: brand name or logo image
 */
export default function decorate(block) {
  // Collect header content that may precede the rows
  const rows = [...block.children];
  block.textContent = '';

  const ul = document.createElement('ul');
  rows.forEach((row) => {
    const li = document.createElement('li');
    const pic = row.querySelector('picture');
    if (pic) {
      li.append(pic);
    } else {
      li.textContent = row.textContent.trim();
    }
    ul.append(li);
  });

  block.append(ul);
}
