export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      // Handle iframes (e.g., YouTube embeds)
      const iframe = col.querySelector('iframe');
      if (iframe) {
        col.classList.add('content-block-1-video');
        // Create responsive wrapper
        const wrapper = document.createElement('div');
        wrapper.classList.add('content-block-1-video-wrapper');
        // Move iframe into wrapper, replacing its parent <p> if any
        const parent = iframe.parentElement;
        if (parent.tagName === 'P') {
          parent.replaceWith(wrapper);
        } else {
          col.insertBefore(wrapper, col.firstChild);
        }
        wrapper.appendChild(iframe);
      }

      // Handle images (column without iframe)
      if (!iframe && col.querySelector('img')) {
        col.classList.add('content-block-1-image');
      }
    });
  });
}
