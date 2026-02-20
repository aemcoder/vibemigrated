export default function decorate(block) {
  // Wrap all logo rows in a scrolling track
  const logos = [...block.children];
  const track = document.createElement('div');
  track.className = 'logo-carousel-track';

  logos.forEach((row) => {
    const cell = row.querySelector(':scope > div');
    if (cell) {
      const item = document.createElement('div');
      item.className = 'logo-carousel-item';
      item.innerHTML = cell.innerHTML;
      track.appendChild(item);
    }
  });

  // Duplicate logos for seamless infinite scroll
  const clone = track.cloneNode(true);
  clone.className = 'logo-carousel-track';
  clone.setAttribute('aria-hidden', 'true');

  block.textContent = '';
  const wrapper = document.createElement('div');
  wrapper.className = 'logo-carousel-scroll';
  wrapper.appendChild(track);
  wrapper.appendChild(clone);
  block.appendChild(wrapper);
}
