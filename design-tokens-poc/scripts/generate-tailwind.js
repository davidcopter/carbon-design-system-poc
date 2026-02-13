const tokens = require('../build/js/index.js');

const colors = {};
const fontSize = {};
const fontWeight = {};
const lineHeight = {};
const spacing = {};
const borderRadius = {};
const boxShadow = {};
const fontFamily = {};

// Process each token from the exports
Object.keys(tokens).forEach(key => {
  const value = tokens[key];

  // Color tokens
  if (key.startsWith('Color')) {
    let colorKey = key.replace('Color', '');
    // Convert to camelCase for Tailwind
    colorKey = colorKey.charAt(0).toLowerCase() + colorKey.slice(1);
    colors[colorKey] = value;
  }

  // Font size tokens
  if (key.startsWith('FontSize')) {
    const sizeKey = key.replace('FontSize', '').toLowerCase();
    fontSize[sizeKey] = value;
  }

  // Font weight tokens
  if (key.startsWith('FontWeight')) {
    const weightKey = key.replace('FontWeight', '').toLowerCase();
    fontWeight[weightKey] = parseInt(value);
  }

  // Line height tokens
  if (key.startsWith('LineHeight')) {
    const heightKey = key.replace('LineHeight', '').toLowerCase();
    lineHeight[heightKey] = value;
  }

  // Spacing tokens
  if (key.startsWith('Spacing')) {
    const spacingKey = key.replace('Spacing', '').toLowerCase();
    spacing[spacingKey] = value;
  }

  // Border radius tokens
  if (key.startsWith('BorderRadius')) {
    const radiusKey = key.replace('BorderRadius', '').toLowerCase();
    if (radiusKey === 'none') {
      borderRadius['0'] = value;
    } else if (radiusKey === 'full') {
      borderRadius['full'] = value;
    } else {
      borderRadius[radiusKey] = value;
    }
  }

  // Shadow tokens
  if (key.startsWith('Shadow')) {
    const shadowKey = key.replace('Shadow', '').toLowerCase();
    if (shadowKey === 'none') {
      boxShadow['none'] = value;
    } else if (shadowKey === 'sm') {
      boxShadow['sm'] = value;
    } else if (shadowKey === 'base') {
      boxShadow['default'] = value;
    } else if (shadowKey === 'md') {
      boxShadow['md'] = value;
    } else if (shadowKey === 'lg') {
      boxShadow['lg'] = value;
    } else if (shadowKey === 'xl') {
      boxShadow['xl'] = value;
    }
  }

  // Font family tokens
  if (key.startsWith('FontFamily')) {
    const familyKey = key.replace('FontFamily', '').toLowerCase();
    fontFamily[familyKey] = value;
  }
});

// Generate Tailwind theme file
const theme = {
  theme: {
    extend: {
      colors,
      fontFamily,
      fontSize,
      fontWeight,
      lineHeight,
      spacing,
      borderRadius,
      boxShadow
    }
  }
};

// Write theme.js
const fs = require('fs');
const path = require('path');

const buildPath = path.join(__dirname, '..', 'build', 'tailwind');
if (!fs.existsSync(buildPath)) {
  fs.mkdirSync(buildPath, { recursive: true });
}

const themePath = path.join(buildPath, 'theme.js');
fs.writeFileSync(themePath, `module.exports = ${JSON.stringify(theme, null, 2)};`);

console.log('✓ Tailwind theme generated at build/tailwind/theme.js');
console.log(`  - ${Object.keys(colors).length} colors`);
console.log(`  - ${Object.keys(fontSize).length} font sizes`);
console.log(`  - ${Object.keys(spacing).length} spacing values`);
console.log(`  - ${Object.keys(borderRadius).length} border radius values`);
console.log(`  - ${Object.keys(boxShadow).length} shadow values`);
