# Setup Guide for New Projects

This guide explains how to set up a new project to use the shared Uniform styles package.

## Prerequisites

- Node.js 14+ and npm or yarn
- Vite or Create React App (or any React build tool)

## Step 1: Create a New React Project

### Option A: With Vite
```bash
npm create vite@latest my-new-project -- --template react
cd my-new-project
npm install
```

### Option B: With Create React App
```bash
npx create-react-app my-new-project
cd my-new-project
```

## Step 2: Install the Shared Styles Package

```bash
npm install @adam-porter/shared-uniform-styles
```

Or if published as a git package:
```bash
npm install https://github.com/adam-porter/shared-uniform-styles.git
```

## Step 3: Import Styles in Your Entry Point

### For Vite (src/main.jsx):
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Import shared styles - ORDER MATTERS!
import '@adam-porter/shared-uniform-styles/src/uniform-design-tokens.css'
import '@adam-porter/shared-uniform-styles/src/index.css'
import '@adam-porter/shared-uniform-styles/src/uniform-design-system.css'

import './index.css' // Your own styles (optional)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

### For Create React App (src/index.js):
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

## Step 4: Add Google Fonts to HTML

Update `public/index.html` (or `index.html` for Vite) to include the Barlow font:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Add this: Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap" rel="stylesheet">

    <title>My App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## Step 5: Start Using Design Tokens

Now you can use the design tokens throughout your components:

```jsx
// Example component using design tokens
export function MyComponent() {
  return (
    <>
      <style>
        {`
          .my-card {
            padding: var(--u-space-two, 32px);
            background-color: var(--u-color-background-container, #fefefe);
            border: 1px solid var(--u-color-line-subtle, #c4c6c8);
            border-radius: var(--u-border-radius-medium, 4px);
          }

          .my-title {
            font-family: var(--u-font-body);
            font-size: var(--u-font-size-large, 20px);
            font-weight: var(--u-font-weight-bold, 700);
            color: var(--u-color-base-foreground-contrast, #071c31);
          }
        `}
      </style>

      <div className="my-card">
        <h2 className="my-title">Welcome</h2>
      </div>
    </>
  )
}
```

## Step 6 (Optional): Set Up Storybook

If you want component documentation and access to Uniform Web components:

```bash
npx storybook@latest init --builder vite
```

Then update `.storybook/main.js`:

```javascript
export default {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  refs: {
    'uniform-web': {
      title: 'Uniform Web Storybook',
      url: 'https://uniform-web.storybook.hudltools.com',
    },
  },
}
```

Run Storybook:
```bash
npm run storybook
```

## Available CSS Custom Properties

### Spacing
- `--u-space-zero` (0)
- `--u-space-eighth` (2px)
- `--u-space-quarter` (4px)
- `--u-space-half` (8px)
- `--u-space-three-quarter` (12px)
- `--u-space-one` (16px)
- `--u-space-one-and-half` (24px)
- `--u-space-two` (32px)
- `--u-space-three` (48px)
- `--u-space-four` (64px)

### Colors
- `--u-color-base-foreground` (#36485c)
- `--u-color-base-foreground-contrast` (#071c31)
- `--u-color-base-background` (#e0e1e1)
- `--u-color-background-container` (#fefefe)
- `--u-color-line-subtle` (#c4c6c8)
- `--u-color-emphasis-background-contrast` (#0273e3)
- `--u-color-alert-foreground` (#bb1700)
- `--u-color-success-foreground` (#2e7d32)

### Typography
- `--u-font-body` (Barlow, with system font fallbacks)
- `--u-font-weight-regular` (400)
- `--u-font-weight-medium` (500)
- `--u-font-weight-bold` (700)
- `--u-font-size-small` (14px)
- `--u-font-size-default` (16px)
- `--u-font-size-large` (20px)

### Border Radius
- `--u-border-radius-small` (2px)
- `--u-border-radius-medium` (4px)
- `--u-border-radius-large` (8px)

## Troubleshooting

### "Cannot find module" error
- Ensure you've run `npm install @adam-porter/shared-uniform-styles`
- Check that the package is listed in your `package.json`

### Styles not applying
- Make sure the import order is correct (design-tokens first)
- Check that you're using the correct CSS variable names
- Open browser DevTools to verify CSS is loaded

### Font not rendering
- Verify the Google Fonts link is in your HTML `<head>`
- Check the font-family in your CSS matches the design token

### CSS variables undefined
- Make sure `uniform-design-tokens.css` is imported first
- Check for typos in variable names (they're prefixed with `--u-`)

## Next Steps

1. Copy components from the original project if needed
2. Start building your app with the shared design system
3. See README.md for complete documentation

---

**Need Help?** Refer to the main README.md or the original project repository.
