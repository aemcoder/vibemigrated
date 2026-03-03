export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length > 0) {
    const mainRow = rows[0];
    const picture = mainRow.querySelector('picture');
    if (picture) {
      mainRow.className = 'workflow-image-media';
      const wrapper = document.createElement('div');
      wrapper.className = 'workflow-image-glass';
      wrapper.appendChild(picture);
      mainRow.textContent = '';
      mainRow.appendChild(wrapper);
    }
  }
}
