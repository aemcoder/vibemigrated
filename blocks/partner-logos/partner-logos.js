export default function decorate(block) {
  // Extract all images from the decorated block rows
  const images = [...block.querySelectorAll('img')];

  // Clear the block content
  block.textContent = '';

  // Create two identical tracks for seamless infinite scroll
  for (let i = 0; i < 2; i += 1) {
    const track = document.createElement('div');
    track.className = 'partner-logos-track';
    if (i === 1) track.setAttribute('aria-hidden', 'true');

    images.forEach((img) => {
      const item = document.createElement('div');
      item.className = 'partner-logos-item';
      const clonedImg = img.cloneNode(true);
      clonedImg.loading = 'eager';
      item.appendChild(clonedImg);
      track.appendChild(item);
    });

    block.appendChild(track);
  }
}
