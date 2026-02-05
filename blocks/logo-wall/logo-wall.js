export default function decorate(block) {
  // Get all logo images from the block
  const rows = [...block.children];
  const logos = [];

  rows.forEach((row) => {
    const cols = [...row.children];
    cols.forEach((col) => {
      const img = col.querySelector('img');
      if (img) {
        logos.push(img);
      }
    });
  });

  // Clear the block and rebuild with logo items
  block.innerHTML = '';

  // Create the logo container
  const logoContainer = document.createElement('div');
  logoContainer.className = 'logo-wall-container';

  logos.forEach((img) => {
    const logoItem = document.createElement('div');
    logoItem.className = 'logo-wall-item';
    img.loading = 'lazy';
    logoItem.appendChild(img);
    logoContainer.appendChild(logoItem);
  });

  block.appendChild(logoContainer);
}
