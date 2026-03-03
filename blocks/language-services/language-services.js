export default function decorate(block) {
  // Extract content elements
  const rows = [...block.children];

  // Create semantic wrapper
  const wrapper = document.createElement('div');
  wrapper.classList.add('language-services-wrapper');

  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      // Move all children from each column into the wrapper
      while (col.firstChild) {
        wrapper.appendChild(col.firstChild);
      }
    });
    row.remove();
  });

  // Style language links list
  const lists = wrapper.querySelectorAll('ul');
  lists.forEach((list) => {
    list.classList.add('language-links');
  });

  block.appendChild(wrapper);
}
