# R-Header Block

A rich header hero block with full-width background image and overlaid title text.

## Source

- **URL**: https://www.astrazeneca.com/
- **Selector**: `.richHeader`
- **Captured**: 2026-02-05

## Usage

The r-header block displays a full-width hero banner with a background image and overlay text.

### Content Structure

```
| r-header |
| --- |
| ![Background Image](path/to/image.jpg) |
| # Heading Text |
```

### Example

```html
<div class="r-header">
  <div>
    <div>
      <picture>
        <img src="./media_hero.jpg" alt="">
      </picture>
      <h1>What science can do</h1>
    </div>
  </div>
</div>
```

## Design Tokens

| Token | Value | Description |
|-------|-------|-------------|
| `--r-header-height` | 410px | Block height |
| `--r-header-min-height` | 300px | Minimum height |
| `--r-header-title-size` | 42px | Heading font size |
| `--r-header-title-weight` | 300 | Heading font weight (light) |
| `--r-header-title-line-height` | 48px | Heading line height |
| `--r-header-title-color` | #fff | Heading color (white) |
| `--r-header-content-max-width` | 1200px | Content container max width |

## Styling Notes

- Title uses italic style (`font-style: italic`)
- Background image uses `object-fit: cover` for full coverage
- Content is vertically centered using flexbox
- Responsive: reduces title size on mobile (<600px)

## Files

- `r-header.js` - Block decoration logic
- `r-header.css` - Block styles with design tokens
