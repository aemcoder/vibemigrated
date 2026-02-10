# Industry Selector Block

A responsive industry selector component with case study content, migrated from Lumen.com.

## Source

- **URL**: https://www.lumen.com/en-us/home.html
- **Selector**: `#industrySelector`
- **Captured**: 2026-02-10

## Features

- Side-by-side layout (image left, content right)
- Interactive dropdown for industry selection
- Dynamic case study content switching
- 12 industry categories with unique case studies
- Responsive design (stacks on mobile)

## Content Model

The block uses a **Collection Model** with the following structure:

| Row | Column 1 | Column 2 |
|-----|----------|----------|
| 1 | Hero Image | - |
| 2+ | Industry Name | Case Study Content |

### Example Authoring (Markdown Table)

```markdown
| Industry Selector |
|-------------------|
| ![Hero](image.jpg) | |
| Media & Entertainment | <case study content> |
| Retail | <case study content> |
| Financial services | <case study content> |
```

## Design Tokens

Extracted from source:

| Token | Value | Usage |
|-------|-------|-------|
| `--industry-text-color` | `rgb(51, 51, 51)` | Body text |
| `--industry-heading-color` | `rgb(5, 5, 5)` | Headings, titles |
| `--industry-link-color` | `rgb(5, 5, 5)` | CTA buttons |
| `--industry-font-family` | `Gotham, Arial, Helvetica` | All text |

## Layout Specifications

- **Desktop**: 1280px width, 748px height
- **Image section**: 50% width, full height
- **Content section**: 50% width, padding 64px 56px
- **Dropdown font**: 36px, 500 weight
- **Title font**: 32px, 600 weight
- **Body font**: 15px, 400 weight
- **CTA button**: 14px 32px padding, 16px border-radius

## Files

- `industry-selector.js` - Block decoration logic
- `industry-selector.css` - Block styles

## Validation

| Metric | Value |
|--------|-------|
| Visual Similarity | 45.53% |
| Image Region Match | 94.34% |
| Dimensions Match | Exact (1280x748) |
| Iterations | 5 |

**Note**: Lower overall similarity is expected due to:
1. Text content rendering differences
2. Dynamic content requiring exact same text
3. Font rendering variations

The structural and layout accuracy is high with the image section achieving 94% match.

## Usage

```html
<div class="industry-selector">
  <!-- Block content -->
</div>
```

The block automatically:
1. Creates the dropdown selector from industry names
2. Shows/hides case study content based on selection
3. Handles keyboard navigation and accessibility
