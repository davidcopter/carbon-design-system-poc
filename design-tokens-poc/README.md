# @company/design-tokens

Design tokens extracted from IBM Carbon Design System, converted to multiple formats for use in various platforms.

## Installation

This is a local package. Install from the local directory:

```bash
npm install ../design-tokens-poc
```

Or add to your package.json:

```json
{
  "dependencies": {
    "@company/design-tokens": "file:../design-tokens-poc"
  }
}
```

## Available Formats

### JavaScript

```javascript
import tokens from '@company/design-tokens/build/js';

console.log(tokens.ColorSemanticPrimary); // "#0f62fe"
console.log(tokens.FontSizeBase); // "1rem"
```

### Tailwind CSS Theme

```javascript
const theme = require('@company/design-tokens/build/tailwind/theme');

// Use in tailwind.config.js:
module.exports = {
  theme: {
    extend: {
      ...theme.theme.extend
    }
  }
};
```

### CSS Variables

```css
@import '@company/design-tokens/build/css/variables.css';

.my-element {
  color: var(--color-semantic-primary);
  font-size: var(--font-size-base);
}
```

## Token Categories

- **Colors**: Blue, Gray, Semantic colors (primary, text, border, background, success, danger, warning)
- **Typography**: Font families, sizes, weights, line heights, letter spacing
- **Spacing**: Scale from 0 to 24 (4px base)
- **Border Radius**: From none to full
- **Shadows**: sm, base, md, lg, xl, none

## Building

```bash
npm run build
```

This generates:
- `build/js/index.js` - JavaScript exports
- `build/tailwind/theme.js` - Tailwind CSS theme
- `build/css/variables.css` - CSS custom properties
