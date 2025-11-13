/**
 * Shared Uniform Styles Package
 *
 * Export CSS file paths for use in other projects.
 * Import these files in your application in the following order:
 *
 * 1. uniform-design-tokens.css (defines CSS custom properties)
 * 2. index.css (global reset and utilities)
 * 3. uniform-design-system.css (external Uniform Web Storybook styles)
 *
 * Example usage in your main.jsx or index.js:
 * import '@adam-porter/shared-uniform-styles/src/uniform-design-tokens.css'
 * import '@adam-porter/shared-uniform-styles/src/index.css'
 * import '@adam-porter/shared-uniform-styles/src/uniform-design-system.css'
 */

export const CSS_FILES = {
  tokens: './uniform-design-tokens.css',
  global: './index.css',
  uniform: './uniform-design-system.css'
};

export default CSS_FILES;
