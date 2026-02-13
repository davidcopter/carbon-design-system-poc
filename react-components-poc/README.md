# @company/react-components

React components built with IBM Carbon Design System tokens.

## Installation

This is a local package. Install from the local directory:

```bash
npm install ../react-components-poc
```

Or add to your package.json:

```json
{
  "dependencies": {
    "@company/react-components": "file:../react-components-poc"
  }
}
```

## Setup

This package uses design tokens from `@company/design-tokens`. Make sure it's installed first.

### Tailwind CSS Configuration

The package includes a pre-configured `tailwind.config.js` that extends with design tokens. However, you need to install Tailwind CSS in your project:

```bash
npm install tailwindcss postcss autoprefixer
```

### Usage with Tailwind

Create a `tailwind.config.js` in your project:

```javascript
const designTokens = require('@company/design-tokens/build/tailwind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      ...designTokens.theme.extend
    }
  },
  plugins: [],
}
```

## Components

### Button

```typescript
import { Button } from '@company/react-components';

<Button variant="primary" size="md" onClick={() => alert('Clicked!')}>
  Click me
</Button>
```

**Props:**
- `variant`: `'primary' | 'secondary' | 'ghost' | 'danger'` (default: `'primary'`)
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- All standard HTML button attributes

### Input

```typescript
import { Input } from '@company/react-components';

<Input
  type="email"
  label="Email"
  placeholder="your@email.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

**Props:**
- `variant`: `'text' | 'email' | 'password' | 'number'` (default: `'text'`)
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `label`: `string` - Optional label for the input
- `error`: `boolean` - Adds error styling (default: `false`)
- All standard HTML input attributes

### Card

```typescript
import { Card } from '@company/react-components';

<Card elevation="md" padding="lg">
  <h2>Card Title</h2>
  <p>Card content goes here.</p>
</Card>
```

**Props:**
- `elevation`: `'none' | 'sm' | 'base' | 'md' | 'lg' | 'xl'` (default: `'base'`)
- `padding`: `'none' | 'sm' | 'md' | 'lg'` (default: `'md'`)
- All standard HTML div attributes

## Building

```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` directory.

## Design Tokens

All components use design tokens from IBM Carbon Design System. Tokens are consumed via Tailwind CSS utility classes that map to the design system values.

### Used Tokens

**Colors:**
- `semanticPrimary` - Primary action color (#0f62fe)
- `gray-20`, `gray-30`, etc. - Gray scale
- `red-60`, `red-70` - Danger states

**Spacing:**
- `spacing-1` through `spacing-24` - Consistent spacing scale

**Typography:**
- `text-sm`, `text-base`, `text-lg` - Size system
- `font-medium` - Font weight

**Effects:**
- `shadow-sm`, `shadow-md`, etc. - Elevation levels
- `rounded-lg` - Border radius
