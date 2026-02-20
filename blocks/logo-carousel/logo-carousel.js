export default function decorate(block) {
  // Each child div is a logo row (single logo per row from the content model)
  const logos = [...block.children];

  // Create a scrolling track container
  const track = document.createElement('div');
  track.classList.add('logo-carousel-track');

  logos.forEach((row) => {
    const img = row.querySelector('img');
    if (img) {
      const logoItem = document.createElement('div');
      logoItem.classList.add('logo-carousel-item');
      logoItem.appendChild(img);
      track.appendChild(logoItem);
    }
  });

  // Clear block and add the track
  block.textContent = '';
  block.appendChild(track);
}
