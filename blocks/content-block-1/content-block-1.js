export default function decorate(block) {
  // Get all rows in the block
  const rows = [...block.children];

  rows.forEach((row) => {
    // Add row class
    row.classList.add('content-block-1-row');

    // Process each column in the row
    const cols = [...row.children];
    cols.forEach((col) => {
      col.classList.add('content-block-1-col');

      // Handle iframe (video embed)
      const iframe = col.querySelector('iframe');
      if (iframe) {
        col.classList.add('content-block-1-video');
        // Wrap iframe in responsive container
        const wrapper = document.createElement('div');
        wrapper.classList.add('content-block-1-video-wrapper');
        iframe.parentNode.insertBefore(wrapper, iframe);
        wrapper.appendChild(iframe);
      }

      // Handle images
      const img = col.querySelector('img');
      if (img && !iframe) {
        col.classList.add('content-block-1-image');
      }
    });
  });
}
