export default function decorate(block) {
  // Get the single row with two columns
  const row = block.querySelector(':scope > div');
  if (row) {
    row.classList.add('content-section-1-row');
    const cols = [...row.children];
    cols.forEach((col, i) => {
      col.classList.add('content-section-1-col');
      if (i === 0) col.classList.add('content-section-1-video');
      if (i === 1) col.classList.add('content-section-1-image');
    });

    // Make iframe responsive
    const iframe = block.querySelector('iframe');
    if (iframe) {
      const wrapper = document.createElement('div');
      wrapper.classList.add('content-section-1-iframe-wrapper');
      iframe.parentElement.replaceChild(wrapper, iframe);
      wrapper.appendChild(iframe);
      iframe.removeAttribute('width');
      iframe.removeAttribute('height');
    }
  }
}
