/**
 * Partner Logos Block
 * Displays partner/client logos in an infinite horizontal scrolling marquee
 */
export default function decorate(block) {
  // Get all logo items from the block rows
  const logos = [...block.querySelectorAll(':scope > div')];

  // Create the scrolling container
  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'partner-logos-scroll';

  // Create first carousel group
  const group1 = document.createElement('div');
  group1.className = 'partner-logos-group';

  // Clone each logo into the group
  logos.forEach((logo) => {
    const logoWrapper = document.createElement('div');
    logoWrapper.className = 'partner-logos-item';

    // Get the image from the logo div
    const img = logo.querySelector('img');
    if (img) {
      const clonedImg = img.cloneNode(true);
      clonedImg.loading = 'lazy';
      logoWrapper.appendChild(clonedImg);
    }

    group1.appendChild(logoWrapper);
  });

  // Duplicate for seamless infinite scroll
  const group2 = group1.cloneNode(true);
  group2.setAttribute('aria-hidden', 'true');

  // Assemble the structure
  scrollContainer.appendChild(group1);
  scrollContainer.appendChild(group2);

  // Clear and rebuild
  block.textContent = '';
  block.appendChild(scrollContainer);
}
