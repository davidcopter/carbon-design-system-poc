# Examples

This folder contains example implementations showing how to use the `@company/react-components` library.

## Files

### BasicUsage.jsx
A simple sign-in form demonstrating:
- Button variants (primary, secondary, ghost)
- Input with validation
- Form submission handling
- Helper and error text

### ComponentGallery.jsx
Comprehensive showcase of all available components:
- All button variants and sizes
- All input variants (default, error, disabled, password, email)
- All card variants
- Combined component usage

### TokensExample.jsx
Shows how to use design tokens directly:
- Color tokens usage
- Typography tokens usage
- Theme tokens usage
- Direct token access patterns

## Running Examples

To run these examples:

```bash
# From the react-components-poc directory
cd examples
# You'll need to set up a basic React app to render these components
# Or use Storybook (if configured)
npm run storybook
```

## Example Output

Each example can be imported and used in your React application:

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import BasicUsage from '@company/react-components/examples/BasicUsage';

const root = createRoot(document.getElementById('root'));
root.render(<BasicUsage />);
```

## Customization

Feel free to modify these examples to fit your needs. They demonstrate:
- Common usage patterns
- Best practices
- Integration with design tokens
- Styling approaches
