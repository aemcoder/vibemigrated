export default function decorate(block) {
  // Find all rows in the block
  const rows = [...block.children];

  rows.forEach((row, index) => {
    const cols = [...row.children];

    if (index === 0) {
      // First row: Quick Links + Social Icons
      row.classList.add('footer-links-primary');
      if (cols[0]) cols[0].classList.add('footer-links-quick');
      if (cols[1]) cols[1].classList.add('footer-links-social');
    } else if (index === 1) {
      // Second row: Resources and Legal links
      row.classList.add('footer-links-secondary');
      if (cols[0]) cols[0].classList.add('footer-links-resources');
    } else if (index === 2) {
      // Third row: Copyright
      row.classList.add('footer-links-copyright-row');
      if (cols[0]) cols[0].classList.add('footer-links-copyright');
    }
  });

  // Convert social link text to SVG icons
  const socialLinks = block.querySelectorAll('.footer-links-social a');
  const socialIcons = {
    facebook: '<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><circle fill="#8e8e8e" r="10" cy="10" cx="10"></circle><path fill="#fff" d="M 13.9 12.9 l 0.4 -2.9 l -2.8 0 l 0 -1.9 c 0 -0.8 0.4 -1.6 1.6 -1.6 l 1.3 0 l 0 -2.5 c 0 0 -1.1 -0.2 -2.2 -0.2 c -2.3 0 -3.8 1.4 -3.8 3.9 l 0 2.2 l -2.5 0 l 0 2.9 l 2.5 0 l 0 7 c 0.5 0.1 1 0.1 1.6 0.1 c 0.5 0 1.1 0 1.6 -0.1 l 0 -7 l 2.3 0 z"></path></svg>',
    x: '<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="#8e8e8e" d="M 15.751 0.961 L 18.818 0.961 L 12.118 8.619 L 20 19.039 L 13.828 19.039 L 8.995 12.719 L 3.464 19.039 L 0.395 19.039 L 7.561 10.848 L 0 0.961 L 6.328 0.961 L 10.698 6.738 L 15.751 0.961 Z M 14.675 17.203 L 16.374 17.203 L 5.405 2.7 L 3.581 2.7 L 14.675 17.203 Z"></path></svg>',
    linkedin: '<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="#8e8e8e" d="M2,0h16c1.1,0,2,0.9,2,2v16c0,1.1-0.9,2-2,2H2c-1.1,0-2-0.9-2-2V2C0,0.9,0.9,0,2,0z"></path><path fill="#fff" d="M6.7,15.8H4.2V6.7h2.5V15.8z M16.7,15.8h-2.5v-4.7c0-2.8-3.3-2.6-3.3,0v4.7H8.3V6.7h2.5v1.5c1.2-2.2,5.8-2.3,5.8,2.1V15.8z"></path><circle fill="#fff" cx="5.5" cy="4.13" r="1.5"></circle></svg>',
    youtube: '<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="#8e8e8e" d="M 19.6 5.2 c -0.1 -0.4 -0.3 -0.8 -0.6 -1.1 c -0.3 -0.3 -0.7 -0.5 -1.1 -0.7 C 16.2 3 10 3 10 3 S 3.8 3 2.2 3.4 C 1.8 3.5 1.4 3.8 1.1 4.1 C 0.8 4.4 0.5 4.8 0.4 5.2 C 0 6.8 0 10 0 10 s 0 3.3 0.4 4.8 c 0.1 0.4 0.3 0.8 0.6 1.1 c 0.3 0.3 0.7 0.5 1.1 0.7 c 1.6 0.4 7.8 0.4 7.8 0.4 s 6.2 0 7.8 -0.4 c 0.4 -0.1 0.8 -0.3 1.1 -0.7 c 0.3 -0.3 0.5 -0.7 0.6 -1.1 C 20 13.3 20 10 20 10 S 20 6.8 19.6 5.2 z"></path><path fill="#fff" d="M 8 13 l 5.2 -3 L 8 7.1 V 13 z"></path></svg>',
    instagram: '<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="#8e8e8e" d="M 10 0 C 7.3 0 6.9 0 5.9 0.1 C 4.8 0.1 4.1 0.3 3.5 0.5 C 2.8 0.8 2.2 1.1 1.7 1.7 C 1.1 2.2 0.8 2.8 0.5 3.4 C 0.3 4.1 0.1 4.8 0.1 5.9 C 0 6.9 0 7.3 0 10 C 0 12.7 0 13.1 0.1 14.1 C 0.1 15.2 0.3 15.9 0.5 16.6 C 0.8 17.2 1.1 17.8 1.7 18.3 C 2.2 18.9 2.8 19.2 3.4 19.5 C 4.1 19.7 4.8 19.9 5.9 19.9 C 6.9 20 7.3 20 10 20 C 12.7 20 13.1 20 14.1 19.9 C 15.2 19.9 15.9 19.7 16.6 19.5 C 17.2 19.2 17.8 18.9 18.3 18.3 C 18.9 17.8 19.2 17.2 19.5 16.6 C 19.7 15.9 19.9 15.2 19.9 14.1 C 20 13.1 20 12.7 20 10 C 20 7.3 20 6.9 19.9 5.9 C 19.9 4.8 19.7 4.1 19.5 3.5 C 19.2 2.8 18.9 2.2 18.3 1.7 C 17.8 1.1 17.2 0.8 16.6 0.5 C 15.9 0.3 15.2 0.1 14.1 0.1 C 13.1 0 12.7 0 10 0 Z M 9.1 1.8 C 9.4 1.8 9.7 1.8 10 1.8 C 12.7 1.8 13 1.8 14 1.9 C 15 1.9 15.5 2.1 15.9 2.2 C 16.4 2.4 16.7 2.6 17 3 C 17.4 3.3 17.6 3.6 17.8 4.1 C 17.9 4.5 18.1 5 18.1 6 C 18.2 7 18.2 7.3 18.2 10 C 18.2 12.7 18.2 13 18.1 14 C 18.1 15 17.9 15.5 17.8 15.9 C 17.6 16.4 17.4 16.7 17 17 C 16.7 17.4 16.4 17.6 15.9 17.8 C 15.5 17.9 15 18.1 14 18.1 C 13 18.2 12.7 18.2 10 18.2 C 7.3 18.2 7 18.2 6 18.1 C 5 18.1 4.5 17.9 4.1 17.8 C 3.6 17.6 3.3 17.4 3 17 C 2.6 16.7 2.4 16.4 2.2 15.9 C 2.1 15.5 1.9 15 1.9 14 C 1.8 13 1.8 12.7 1.8 10 C 1.8 7.3 1.8 7 1.9 6 C 1.9 5 2.1 4.5 2.2 4.1 C 2.4 3.6 2.6 3.3 3 2.9 C 3.3 2.6 3.6 2.4 4.1 2.2 C 4.5 2.1 5 1.9 6 1.9 C 6.9 1.8 7.2 1.8 9.1 1.8 Z M 15.3 3.5 C 14.7 3.5 14.1 4 14.1 4.7 C 14.1 5.3 14.7 5.9 15.3 5.9 C 16 5.9 16.5 5.3 16.5 4.7 C 16.5 4 16 3.5 15.3 3.5 Z M 10 4.9 C 7.2 4.9 4.9 7.2 4.9 10 C 4.9 12.8 7.2 15.1 10 15.1 C 12.8 15.1 15.1 12.8 15.1 10 C 15.1 7.2 12.8 4.9 10 4.9 Z M 10 6.7 C 11.8 6.7 13.3 8.2 13.3 10 C 13.3 11.8 11.8 13.3 10 13.3 C 8.2 13.3 6.7 11.8 6.7 10 C 6.7 8.2 8.2 6.7 10 6.7 Z"></path></svg>',
  };

  socialLinks.forEach((link) => {
    const text = link.textContent.trim().toLowerCase();
    const iconKey = Object.keys(socialIcons).find((key) => text.includes(key));
    if (iconKey) {
      link.innerHTML = socialIcons[iconKey];
    }
  });
}
