export default async function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  const row = rows[0];
  const cells = [...row.children];

  // Find the cell with the image (video thumbnail)
  const imgCell = cells.find((c) => c.querySelector('img'));
  if (imgCell) {
    const pic = imgCell.querySelector('picture') || imgCell.querySelector('img').parentElement;
    // Wrap the picture in a video-thumb container with play overlay
    const thumb = document.createElement('div');
    thumb.className = 'video-thumb';
    const overlay = document.createElement('span');
    overlay.className = 'play-overlay';
    overlay.setAttribute('aria-label', 'Play video');

    pic.parentNode.insertBefore(thumb, pic);
    thumb.appendChild(pic);
    thumb.appendChild(overlay);
  }
}
