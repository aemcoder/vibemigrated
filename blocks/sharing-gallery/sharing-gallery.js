export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length < 2) return;

  // First row: image showcase
  const imageRow = rows[0];
  imageRow.classList.add('sharing-gallery-showcase');

  const img = imageRow.querySelector('img');
  if (img) {
    // Wrap image in a glass container
    const wrapper = document.createElement('div');
    wrapper.classList.add('sharing-gallery-glass');
    const imgContainer = img.closest('picture')?.parentElement || img.parentElement;
    imgContainer.parentElement.insertBefore(wrapper, imgContainer);
    wrapper.appendChild(imgContainer);
  }

  // Second row: text descriptions / touts
  const toutsRow = rows[1];
  toutsRow.classList.add('sharing-gallery-touts');

  const touts = [...toutsRow.children];
  touts.forEach((tout, index) => {
    tout.classList.add('sharing-gallery-tout');
    if (index === 0) {
      tout.classList.add('sharing-gallery-tout-active');
    }
  });
}
