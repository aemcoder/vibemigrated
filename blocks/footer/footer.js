import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  // Find and decorate footer sections
  const sections = footer.querySelectorAll(':scope > div');

  sections.forEach((section, index) => {
    // First section is the top bar (logo, nav, social)
    if (index === 0) {
      section.classList.add('footer-top');

      // Find logo image container
      const logoContainer = section.querySelector('p:has(picture), p:has(img)');
      if (logoContainer) {
        logoContainer.classList.add('footer-logo');
      }

      // Find navigation links (ul with links)
      const navList = section.querySelector('ul');
      if (navList) {
        const navContainer = document.createElement('nav');
        navContainer.classList.add('footer-nav');
        navList.querySelectorAll('a').forEach((link) => {
          navContainer.appendChild(link.cloneNode(true));
        });
        navList.replaceWith(navContainer);
      }

      // Find social section - look for heading followed by links with icons
      const headings = section.querySelectorAll('h4, h5, h6');
      headings.forEach((heading) => {
        if (heading.textContent.toLowerCase().includes('follow')) {
          // Get reference to next element before moving the heading
          const socialLinksEl = heading.nextElementSibling;

          // Create social section wrapper
          const socialSection = document.createElement('div');
          socialSection.classList.add('footer-social-section');

          // Clone heading into social section (add class for styling)
          const headingClone = heading.cloneNode(true);
          headingClone.classList.add('footer-social-label');
          socialSection.appendChild(headingClone);

          // Process social links element
          if (socialLinksEl && (socialLinksEl.tagName === 'P' || socialLinksEl.tagName === 'UL')) {
            const socialIcons = document.createElement('div');
            socialIcons.classList.add('footer-social-icons');

            const links = socialLinksEl.querySelectorAll('a');
            links.forEach((link) => {
              // Clone link and keep only icon
              const linkClone = link.cloneNode(true);
              socialIcons.appendChild(linkClone);
            });

            if (links.length > 0) {
              socialSection.appendChild(socialIcons);
              socialLinksEl.remove();
            }
          }

          // Remove original heading and append social section
          heading.remove();
          section.appendChild(socialSection);
        }
      });
    } else {
      // Other sections are bottom content (copyright, description)
      section.classList.add('footer-bottom');
    }
  });

  block.append(footer);
}
