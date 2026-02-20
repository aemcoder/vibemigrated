export default function decorate(block) {
  // Collect all logo items from block rows
  const logos = [...block.children].map((row) => {
    const img = row.querySelector('picture, img');
    if (img) return img.closest('picture') || img;
    return null;
  }).filter(Boolean);

  // Clear block and build track structure
  block.textContent = '';

  const track = document.createElement('div');
  track.classList.add('logo-carousel-track');

  // Add logos to track
  logos.forEach((logo) => {
    const item = document.createElement('div');
    item.classList.add('logo-carousel-item');
    item.append(logo.cloneNode(true));
    track.append(item);
  });

  // Duplicate logos twice more for seamless infinite scroll
  for (let i = 0; i < 2; i += 1) {
    logos.forEach((logo) => {
      const item = document.createElement('div');
      item.classList.add('logo-carousel-item');
      item.append(logo.cloneNode(true));
      track.append(item);
    });
  }

  block.append(track);
}
