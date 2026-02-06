/**
 * Footer Bottom Block
 * Displays country selector, legal navigation links, and copyright text
 */
export default function decorate(block) {
  // Get all rows from the block
  const rows = [...block.children];

  // Clear block and rebuild structure
  block.innerHTML = '';

  // Create main wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'footer-bottom-wrapper';

  // Row 1: Country selector + Navigation links
  if (rows[0]) {
    const topRow = document.createElement('div');
    topRow.className = 'footer-bottom-top';

    // Get columns from first row
    const columns = [...rows[0].children];

    // First column: Country selector
    if (columns[0]) {
      const countrySelector = document.createElement('div');
      countrySelector.className = 'footer-bottom-country';

      // Find flag image and create dropdown
      const flagImg = columns[0].querySelector('img');
      const countryLinks = columns[0].querySelectorAll('a');

      if (flagImg || countryLinks.length > 0) {
        // Create toggle button
        const toggle = document.createElement('button');
        toggle.className = 'footer-bottom-country-toggle';
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Select country');

        if (flagImg) {
          toggle.appendChild(flagImg.cloneNode(true));
        }

        const arrow = document.createElement('span');
        arrow.className = 'footer-bottom-country-arrow';
        toggle.appendChild(arrow);

        countrySelector.appendChild(toggle);

        // Create dropdown if there are country links
        if (countryLinks.length > 0) {
          const dropdown = document.createElement('div');
          dropdown.className = 'footer-bottom-country-dropdown';

          const list = document.createElement('ul');
          countryLinks.forEach(link => {
            const li = document.createElement('li');
            const img = link.closest('li')?.querySelector('img');
            if (img) {
              li.appendChild(img.cloneNode(true));
            }
            li.appendChild(link.cloneNode(true));
            list.appendChild(li);
          });

          dropdown.appendChild(list);
          countrySelector.appendChild(dropdown);

          // Toggle dropdown on click
          toggle.addEventListener('click', () => {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !isExpanded);
            dropdown.classList.toggle('is-open');
          });
        }
      }

      topRow.appendChild(countrySelector);
    }

    // Second column: Navigation links
    if (columns[1]) {
      const navLinks = document.createElement('nav');
      navLinks.className = 'footer-bottom-nav';
      navLinks.setAttribute('aria-label', 'Legal and footer navigation');

      const links = columns[1].querySelectorAll('a');
      const ul = document.createElement('ul');

      links.forEach(link => {
        const li = document.createElement('li');
        li.appendChild(link.cloneNode(true));
        ul.appendChild(li);
      });

      navLinks.appendChild(ul);
      topRow.appendChild(navLinks);
    }

    wrapper.appendChild(topRow);
  }

  // Row 2: Copyright text
  if (rows[1]) {
    const copyright = document.createElement('div');
    copyright.className = 'footer-bottom-copyright';
    copyright.innerHTML = rows[1].textContent.trim();
    wrapper.appendChild(copyright);
  }

  block.appendChild(wrapper);
}
