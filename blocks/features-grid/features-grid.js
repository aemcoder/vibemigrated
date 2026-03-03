const ICONS = {
  'icon-file-management': `<svg preserveAspectRatio="xMinYMid meet" role="img" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 19" width="100%" height="100%"><title>Reviews</title><path fill="#8952FD" fill-rule="evenodd" d="M4.167 0a.875.875 0 1 0 0 1.75h11.667a.875.875 0 0 0 0-1.75H4.167Zm-.649 5.25c-.622 0-1.101.491-1.101 1.07v9.236c0 .578.479 1.069 1.101 1.069h4.149c.805 0 1.458-.653 1.458-1.458v-2.263l-.84.84a.875.875 0 0 1-1.237-1.238l2.334-2.333a.875.875 0 0 1 1.237 0l2.333 2.333a.875.875 0 1 1-1.237 1.238l-.84-.84v2.263a3.208 3.208 0 0 1-3.208 3.208H3.518c-1.562 0-2.851-1.248-2.851-2.82V6.32c0-1.57 1.289-2.82 2.851-2.82h12.965c1.562 0 2.85 1.248 2.85 2.82v9.236c0 1.57-1.288 2.819-2.85 2.819H14.7a.875.875 0 0 1 0-1.75h1.783c.622 0 1.1-.491 1.1-1.07V6.32c0-.578-.478-1.069-1.1-1.069H3.518Z" clip-rule="evenodd"></path></svg>`,
  'icon-review': `<svg preserveAspectRatio="xMinYMid meet" role="img" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 16" width="100%" height="100%"><title>People</title><path fill="#8952FD" fill-rule="evenodd" d="M11.002 8c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4Zm0-6.5a2.5 2.5 0 1 1-.001 5.002 2.5 2.5 0 0 1 .001-5.002Z" clip-rule="evenodd"></path><path fill="#8952FD" d="M6.723 7.45c-.49.34-1.08.55-1.72.55-1.65 0-3-1.35-3-3s1.35-3 3-3c.29 0 .55.06.82.14-.16.47-.27.96-.31 1.47-.16-.06-.33-.11-.51-.11-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5c.36 0 .68-.13.94-.34.2.46.46.9.78 1.29Zm-.92 1.63c-.72.48-1.34 1.02-1.85 1.58-1.09.33-1.81 1.15-2.23 1.84h.99c-.17.49-.24.99-.2 1.5h-1.3c-.43 0-.82-.21-1.04-.57-.21-.35-.23-.77-.05-1.14C.612 11.3 2.072 9 5.002 9c.29 0 .54.04.8.04Z"></path><path fill="#8952FD" fill-rule="evenodd" d="M11.002 9c3.31 0 5.382 1.84 6.532 3.39h.01c.51.69.6 1.54.23 2.28-.42.82-1.782 1.33-2.772 1.33H6.503c-1 0-1.87-.51-2.28-1.33-.37-.74-.28-1.59.23-2.28C5.603 10.84 7.693 9 11.003 9Zm4.492 5.49c.41 0 .78-.19.93-.5h.01c.12-.23.08-.48-.09-.71-1.38-1.85-3.18-2.78-5.34-2.78-2.16 0-3.96.93-5.341 2.78-.17.24-.2.48-.09.71.15.3.52.5.93.5h8.99Z" clip-rule="evenodd"></path></svg>`,
  'icon-cloud': `<svg preserveAspectRatio="xMinYMid meet" role="img" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 14" width="100%" height="100%"><title>Cloud</title><path fill="#8952FD" fill-rule="evenodd" d="M4.741 3.6C5.481 1.757 7.29 0 10 0c2.957 0 5.39 2.234 5.956 5.514a5.7 5.7 0 0 1 2.323 1.006c.912.68 1.657 1.726 1.657 3.122 0 2.77-2.502 4.35-4.792 4.35H5.59c-1.42 0-2.79-.598-3.805-1.529C.771 11.532.064 10.221.064 8.76c0-2.82 2.36-4.723 4.677-5.16ZM10 1.5c-2.135 0-3.525 1.482-3.986 2.996a.75.75 0 0 1-.642.528c-1.949.194-3.808 1.723-3.808 3.736 0 .964.47 1.894 1.236 2.598.768.704 1.786 1.134 2.79 1.134h9.554c1.752 0 3.292-1.171 3.292-2.85 0-.803-.414-1.442-1.053-1.92-.654-.486-1.484-.751-2.131-.785a.75.75 0 0 1-.708-.675C14.25 3.286 12.231 1.5 10 1.5Z" clip-rule="evenodd"></path></svg>`,
  'icon-globe': `<svg preserveAspectRatio="xMinYMid meet" role="img" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 21 21" width="100%" height="100%"><title>Globe</title><path fill="#8952FD" fill-rule="evenodd" d="M7.337 1.949A8.61 8.61 0 0 0 2.44 6.174h3.154c.216-1.025.517-1.959.886-2.763A7.963 7.963 0 0 1 .857-1.462ZM1.5 10.083c0-.836.12-1.645.343-2.41h3.503a19.79 19.79 0 0 0-.145 2.41c0 .83.05 1.637.145 2.41H1.843a8.587 8.587 0 0 1-.343-2.41Zm.94 3.91a8.61 8.61 0 0 0 4.897 4.225 7.963 7.963 0 0 1-.857-1.462 13.16 13.16 0 0 1-.886-2.763H2.44Zm4.69 0c.188.8.43 1.52.713 2.136.723 1.574 1.57 2.197 2.24 2.197.67 0 1.518-.623 2.24-2.197.283-.615.526-1.336.713-2.136H7.131Zm7.443 0a13.194 13.194 0 0 1-.886 2.763 7.96 7.96 0 0 1-.858 1.462 8.61 8.61 0 0 0 4.898-4.225h-3.154Zm3.75-1.5h-3.502c.095-.773.144-1.58.144-2.41 0-.83-.05-1.637-.144-2.41h3.503c.223.765.343 1.574.343 2.41a8.59 8.59 0 0 1-.343 2.41Zm-5.014 0H6.858a18.298 18.298 0 0 1-.157-2.41c0-.84.055-1.649.157-2.41h6.45c.102.761.157 1.57.157 2.41 0 .841-.055 1.65-.156 2.41Zm1.264-6.32h3.154a8.61 8.61 0 0 0-4.898-4.224c.329.436.615.935.857 1.462.37.804.67 1.738.887 2.763Zm-6.73-2.136a11.36 11.36 0 0 0-.712 2.137h5.905c-.187-.8-.43-1.52-.713-2.137-.722-1.573-1.57-2.197-2.24-2.197-.67 0-1.517.624-2.24 2.197ZM10.083 0C4.514 0 0 4.514 0 10.083c0 5.57 4.514 10.084 10.083 10.084 5.57 0 10.084-4.515 10.084-10.084S15.652 0 10.083 0Z" clip-rule="evenodd"></path></svg>`,
};

export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cell = row.querySelector('div');
    if (!cell) return;

    // Find the icon paragraph (contains :icon-xxx: pattern)
    const iconP = cell.querySelector('p');
    if (iconP) {
      const iconText = iconP.textContent.trim();
      const iconMatch = iconText.match(/:([^:]+):/);
      if (iconMatch) {
        const iconName = iconMatch[1];
        const svgContent = ICONS[iconName];
        if (svgContent) {
          const iconWrapper = document.createElement('div');
          iconWrapper.className = 'features-grid-icon';
          iconWrapper.innerHTML = svgContent;
          cell.insertBefore(iconWrapper, iconP);
          iconP.remove();
        }
      }
    }

    // Add class to the content area
    const heading = cell.querySelector('h6');
    const body = cell.querySelector('p');
    if (heading) heading.classList.add('features-grid-title');
    if (body) body.classList.add('features-grid-body');
  });
}
