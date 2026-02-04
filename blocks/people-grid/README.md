# People Grid Block

A 3-column responsive grid layout for displaying team member cards with images, names, and descriptions.

## Source

Migrated from AstraZeneca R&D page:
- **URL:** https://www.astrazeneca.com/r-d.html
- **Selector:** `#main > div > div:nth-child(6) > div > div > div > div.parsys_column.l-three-block`
- **Component:** "Our people are our power grid" section

## Usage

```html
<div class="people-grid">
  <div>
    <div>
      <picture>
        <img src="./images/person1.jpg" alt="Person Name">
      </picture>
    </div>
    <div>
      <h3><a href="/profile-url">Person Name</a></h3>
      <p>Job title and description</p>
    </div>
  </div>
  <!-- Additional cards... -->
</div>
```

## Features

- 3-column responsive grid (2 columns on tablet, 1 on mobile)
- Clickable cards with links to profile pages
- Italic name styling
- Gray text colors matching corporate design
- Bottom border separator on each card
- 16:9 aspect ratio images

## Design Tokens

| Token | Value | Description |
|-------|-------|-------------|
| `--people-grid-title-color` | #636868 | Name text color |
| `--people-grid-desc-color` | #636868 | Description text color |
| `--people-grid-title-font-size` | 18px | Name font size |
| `--people-grid-desc-font-size` | 11px | Description font size |
| `--people-grid-border-color` | #e5e5e5 | Card border color |
| `--people-grid-gap` | 20px | Grid gap |

## Migration Details

- **Based on:** Adobe Block Collection "cards" pattern
- **Final similarity score:** 97.82%
- **Iterations:** 2
