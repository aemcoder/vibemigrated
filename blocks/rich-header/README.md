# Rich Header Block

A hero-style header block with a full-width background image and overlaid text, migrated from the AstraZeneca `.richHeader` component.

## Features

- Full-bleed background image
- Gradient overlay on the left side for text readability
- Vertically centered, left-aligned heading
- Italic, lightweight typography
- Responsive design for different screen sizes

## Usage

### Content Structure

```html
<div class="rich-header">
  <div>
    <div>
      <picture>
        <img src="/path/to/hero-image.jpg" alt="Description">
      </picture>
      <h1>Your heading text here</h1>
    </div>
  </div>
</div>
```

### Sample Document

Create a `.plain.html` file with the following structure:

```html
<div>
  <div class="rich-header">
    <div>
      <div>
        <picture>
          <img src="./images/hero-background.jpg" alt="Hero background">
        </picture>
        <h1>What science can do</h1>
      </div>
    </div>
  </div>
</div>
```

## Customization

The block uses CSS custom properties for easy customization:

| Property | Default | Description |
|----------|---------|-------------|
| `--rich-header-text-color` | `#ffffff` | Text color |
| `--rich-header-gradient-start` | `rgba(115, 115, 120, 0.85)` | Gradient start color |
| `--rich-header-gradient-mid` | `rgba(140, 140, 145, 0.5)` | Gradient middle color |
| `--rich-header-gradient-end` | `rgba(180, 180, 185, 0)` | Gradient end color |
| `--rich-header-title-size` | `42px` | Heading font size |
| `--rich-header-title-weight` | `300` | Heading font weight |
| `--rich-header-height` | `410px` | Block height |
| `--rich-header-content-left` | `40px` | Left padding for content |

## Responsive Behavior

- **Desktop (>900px)**: 410px height, 42px title
- **Tablet (600-900px)**: 300px height, 32px title
- **Mobile (<600px)**: 250px height, 24px title

## Migration Source

- **URL**: https://www.astrazeneca.com/
- **Selector**: `.richHeader`
- **Captured**: 2026-02-06
