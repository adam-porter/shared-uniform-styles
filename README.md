# Shared Uniform Styles

Shared Uniform Web Storybook design system styles and CSS tokens for program management applications.

This package provides a complete, reusable design system foundation with:
- **Design Tokens** - CSS custom properties for consistent theming
- **Global Styles** - Reset, utilities, and base styles
- **Uniform Web Integration** - Access to Uniform Web Storybook components

## Installation

```bash
npm install @adam-porter/shared-uniform-styles
```

Or with yarn:
```bash
yarn add @adam-porter/shared-uniform-styles
```

## Usage

Import the CSS files in your application's entry point (e.g., `main.jsx`, `index.js`) **in the following order**:

```javascript
// Import in this exact order
import '@adam-porter/shared-uniform-styles/src/uniform-design-tokens.css'
import '@adam-porter/shared-uniform-styles/src/index.css'
import '@adam-porter/shared-uniform-styles/src/uniform-design-system.css'
```

### With Vite (React)

In `src/main.jsx`:
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Import shared styles
import '@adam-porter/shared-uniform-styles/src/uniform-design-tokens.css'
import '@adam-porter/shared-uniform-styles/src/index.css'
import '@adam-porter/shared-uniform-styles/src/uniform-design-system.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### With Create React App

In `src/index.js`:
```javascript
import '@adam-porter/shared-uniform-styles/src/uniform-design-tokens.css'
import '@adam-porter/shared-uniform-styles/src/index.css'
import '@adam-porter/shared-uniform-styles/src/uniform-design-system.css'

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

## What's Included

### 1. Design Tokens (`uniform-design-tokens.css`)

Complete set of CSS custom properties organized by category:

#### Typography
```css
--u-font-body: 'Barlow', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif
--u-font-heading: 'Barlow', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif
--u-font-weight-regular: 400
--u-font-weight-medium: 500
--u-font-weight-semibold: 600
--u-font-weight-bold: 700
--u-font-size-micro: 12px
--u-font-size-small: 14px
--u-font-size-default: 16px
--u-font-size-large: 20px
--u-font-size-xlarge: 20px
```

#### Colors
```css
/* Alert/Error */
--u-color-alert-background: #fff4f0
--u-color-alert-foreground: #bb1700

/* Background */
--u-color-background-container: #fefefe
--u-color-background-default: #ffffff

/* Base/Neutral */
--u-color-base-background: #e0e1e1
--u-color-base-foreground: #36485c
--u-color-base-foreground-contrast: #071c31
--u-color-base-foreground-subtle: #607081

/* Emphasis/Primary */
--u-color-emphasis-background-contrast: #0273e3
--u-color-emphasis-foreground-reversed: #fefefe

/* Lines/Borders */
--u-color-line-default: #a7aeB5
--u-color-line-subtle: #c4c6c8

/* Success */
--u-color-success-foreground: #2e7d32
```

#### Spacing Scale
```css
--u-space-zero: 0
--u-space-eighth: 2px
--u-space-quarter: 4px
--u-space-half: 8px
--u-space-three-quarter: 12px
--u-space-one: 16px
--u-space-one-and-half: 24px
--u-space-one-half: 24px
--u-space-two: 32px
--u-space-three: 48px
--u-space-four: 64px
```

#### Border Radius
```css
--u-border-radius-small: 2px
--u-border-radius-medium: 4px
--u-border-radius-large: 8px
```

### 2. Global Styles & Utilities (`index.css`)

- **Reset** - Universal margin/padding reset, box-sizing
- **Typography** - Barlow font family, default line-height
- **Utility Classes**:
  - Spacing: `mb-0` through `mb-6`, `mt-0` through `mt-6`, `p-0` through `p-6`
  - Flexbox: `d-flex`, `flex-row`, `justify-content-*`, `align-items-*`
  - Grid: `d-grid`, `gap-1` through `gap-6`
  - Text: `text-primary`, `text-danger`, `text-muted`
  - Background: `bg-primary`, `bg-light`, `bg-danger`
  - Status: `status-paid`, `status-current`, `status-pending`

### 3. Uniform Web Storybook (`uniform-design-system.css`)

External styles from the Uniform Web Storybook design system, providing:
- Component styling for Uniform Web components
- Additional design tokens
- Interactive component styles

## Component Styling Pattern

This package supports the hybrid styling approach used throughout the application:

### CSS-in-JS (Recommended)

Components include scoped styles using CSS-in-JS:

```jsx
const MyComponent = () => {
  return (
    <>
      <style>
        {`
          .my-component {
            display: flex;
            gap: var(--u-space-one, 16px);
            padding: var(--u-space-two, 32px);
          }

          .my-component-title {
            font-family: var(--u-font-body);
            font-weight: var(--u-font-weight-bold, 700);
            color: var(--u-color-base-foreground-contrast, #071c31);
          }
        `}
      </style>
      <div className="my-component">
        <h2 className="my-component-title">Title</h2>
      </div>
    </>
  )
}
```

### Inline Styles with Design Tokens

Use CSS custom properties in inline styles with fallback values:

```jsx
<div
  style={{
    padding: 'var(--u-space-one, 16px)',
    color: 'var(--u-color-base-foreground, #36485c)',
    backgroundColor: 'var(--u-color-background-container, #fefefe)'
  }}
>
  Content
</div>
```

### Utility Classes

Use global utility classes for common patterns:

```jsx
<div className="d-flex gap-2 p-3">
  <span className="text-primary">Label</span>
  <span className="text-muted">Value</span>
</div>
```

## Extending Tokens

To customize tokens for your project, override them in your own CSS file **after importing this package**:

```css
/* In your project's styles */
:root {
  --u-font-size-default: 17px; /* Override the default */
  --u-color-primary: #your-color; /* Add custom tokens */
}
```

## Responsive Design

This package uses standard CSS media queries with a mobile-first approach:

- **Mobile**: `max-width: 767px`
- **Tablet/Desktop**: `768px+`

Example:
```css
@media (max-width: 767px) {
  .component {
    flex-direction: column;
    padding: var(--u-space-half, 8px);
  }
}
```

## Font Family

The default font family is **Barlow**, sourced from Google Fonts with system font fallbacks:

```
'Barlow', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif
```

Ensure Google Fonts are loaded in your HTML:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet">
```

## Browser Support

Requires support for CSS Custom Properties (CSS Variables):
- Chrome 49+
- Firefox 31+
- Safari 9.1+
- Edge 15+
- Not supported in IE 11

## Storybook Integration

To use this package with Storybook and access Uniform Web components:

1. Copy the `.storybook` configuration from the original project
2. Install Storybook: `npm install --save-dev storybook @storybook/react @storybook/react-vite`
3. Configure refs for Uniform Web in `.storybook/main.js`:

```javascript
export default {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  refs: {
    'uniform-web': {
      title: 'Uniform Web Storybook',
      url: 'https://uniform-web.storybook.hudltools.com',
    },
  },
}
```

## Troubleshooting

### CSS Variables not working
- Ensure you're importing the `uniform-design-tokens.css` file **first**
- Check that your CSS selectors match the custom property names (e.g., `var(--u-font-body)`)
- Provide fallback values for better browser compatibility

### Fonts not rendering
- Ensure Google Fonts are imported in your HTML `<head>`:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,400;0,500;0,600;0,700&display=swap" rel="stylesheet">
  ```
- Check that `--u-font-body` is properly defined in the design tokens

### Import conflicts
- If you have your own CSS files, make sure they import this package's styles **first**
- Use CSS specificity appropriately to avoid conflicts

## Contributing

To contribute improvements:
1. Make changes in the original project
2. Update this package accordingly
3. Increment the version number in `package.json`
4. Publish to npm

## License

ISC

## Support

For issues or questions, contact the development team or refer to the original project repository.

---

**Last Updated**: November 2025
**Version**: 1.0.0
