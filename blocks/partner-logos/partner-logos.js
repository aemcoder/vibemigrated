export default function decorate(block) {
  const logoItems = [...block.children];

  // Create the marquee container
  const marqueeTrack = document.createElement('div');
  marqueeTrack.className = 'partner-logos-track';

  // Create first group of logos
  const group1 = document.createElement('div');
  group1.className = 'partner-logos-group';

  // Create second group for seamless loop
  const group2 = document.createElement('div');
  group2.className = 'partner-logos-group';

  // Process each logo item
  logoItems.forEach((item) => {
    const picture = item.querySelector('picture');
    if (picture) {
      const logoWrapper = document.createElement('div');
      logoWrapper.className = 'partner-logo-item';
      logoWrapper.appendChild(picture.cloneNode(true));
      group1.appendChild(logoWrapper);

      // Clone for seamless infinite scroll
      const logoWrapperClone = document.createElement('div');
      logoWrapperClone.className = 'partner-logo-item';
      logoWrapperClone.appendChild(picture.cloneNode(true));
      group2.appendChild(logoWrapperClone);
    }
  });

  marqueeTrack.appendChild(group1);
  marqueeTrack.appendChild(group2);

  // Clear block and add marquee
  block.textContent = '';
  block.appendChild(marqueeTrack);
}
