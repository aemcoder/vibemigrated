export default function decorate(block) {
  const rows = [...block.children];
  const logos = [];

  rows.forEach((row) => {
    const img = row.querySelector('img');
    if (img) {
      const logoItem = document.createElement('div');
      logoItem.classList.add('logo-carousel-item');
      const picture = row.querySelector('picture');
      if (picture) {
        logoItem.append(picture);
      } else {
        logoItem.append(img);
      }
      logos.push(logoItem);
    }
  });

  block.textContent = '';

  const track = document.createElement('div');
  track.classList.add('logo-carousel-track');
  logos.forEach((logo) => track.append(logo));
  block.append(track);
}
