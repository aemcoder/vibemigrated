export default function decorate(block) {
  // Tab navigation - smooth scroll to sections on click
  const links = block.querySelectorAll('a');
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.slice(1);
        // Find section by id or by heading text
        let target = document.getElementById(targetId);
        if (!target) {
          // Try to find heading with matching text
          const headings = document.querySelectorAll('h2, h3');
          const match = [...headings].find((h) => {
            const text = h.textContent.trim().replace(/\s+/g, '-');
            return text === targetId || h.textContent.trim() === targetId.replace(/-/g, ' ');
          });
          if (match) target = match;
        }
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      // Update active state
      block.querySelectorAll(':scope > div > div').forEach((d) => d.classList.remove('active'));
      link.closest('div').classList.add('active');
    });
  });
}
