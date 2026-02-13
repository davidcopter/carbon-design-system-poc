// examples/TokensExample.jsx
/**
 * Tokens Example
 * Demonstrates how to use design tokens directly
 */

import React from 'react';
import { colors, themes, type } from '@company/design-tokens';

function TokensExample() {
  const containerStyle = {
    padding: '2rem',
    maxWidth: '800px',
    margin: '0 auto',
    fontFamily: type.fontFamily.sans,
  };

  const colorSwatch = (colorName, colorValue) => ({
    display: 'flex',
    alignItems: 'center',
    padding: '0.75rem',
    marginBottom: '0.5rem',
    border: '1px solid #e0e0e0',
    borderRadius: '4px',
  });

  const swatchBox = (color) => ({
    width: '40px',
    height: '40px',
    borderRadius: '4px',
    marginRight: '1rem',
    backgroundColor: color,
    border: '1px solid #ccc',
  });

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: type.fontSize.heading02, marginBottom: '1rem' }}>
        Design Tokens Example
      </h1>

      {/* Color Tokens */}
      <Card title="Color Tokens">
        <h3 style={{ marginBottom: '1rem' }}>Primary Colors</h3>

        <div style={colorSwatch('blue60', colors.blue60)}>
          <div style={swatchBox(colors.blue60)}></div>
          <div>
            <strong>Primary (blue60)</strong>
            <div style={{ color: '#666' }}>{colors.blue60}</div>
          </div>
        </div>

        <div style={colorSwatch('gray100', colors.gray100)}>
          <div style={swatchBox(colors.gray100)}></div>
          <div>
            <strong>Text (gray100)</strong>
            <div style={{ color: '#666' }}>{colors.gray100}</div>
          </div>
        </div>

        <div style={colorSwatch('gray10', colors.gray10)}>
          <div style={swatchBox(colors.gray10)}></div>
          <div>
            <strong>Background (gray10)</strong>
            <div style={{ color: '#666' }}>{colors.gray10}</div>
          </div>
        </div>

        <div style={colorSwatch('red60', colors.red60)}>
          <div style={swatchBox(colors.red60)}></div>
          <div>
            <strong>Error (red60)</strong>
            <div style={{ color: '#666' }}>{colors.red60}</div>
          </div>
        </div>
      </Card>

      {/* Typography Tokens */}
      <Card title="Typography Tokens" style={{ marginTop: '2rem' }}>
        <h3 style={{ fontSize: type.fontSize.heading03, marginBottom: '1rem' }}>
          Heading 03
        </h3>

        <p style={{ fontSize: type.fontSize.bodyLong01, lineHeight: type.lineHeight.bodyLong01, marginBottom: '1rem' }}>
          This is body long 01 text using IBM Plex Sans font family.
          The font family is: <strong>{type.fontFamily.sans}</strong>
        </p>

        <p style={{ fontSize: type.fontSize.bodyShort01, fontWeight: type.fontWeight.medium, marginBottom: '1rem' }}>
          This is body short 01 with medium font weight.
        </p>

        <p style={{ fontSize: type.fontSize.label01, color: colors.gray70, marginBottom: '1rem' }}>
          This is label 01 text - great for labels and captions.
        </p>

        <p style={{ fontFamily: type.fontFamily.mono, fontSize: type.fontSize.code01 }}>
          This is monospace text: const x = 42;
        </p>
      </Card>

      {/* Theme Tokens */}
      <Card title="Theme Tokens" style={{ marginTop: '2rem' }}>
        <p style={{ marginBottom: '1rem' }}>
          Available themes: <strong>white, g10, g90, g100</strong>
        </p>

        <div style={{
          padding: '1rem',
          backgroundColor: themes.white.background,
          color: themes.white.textPrimary,
          marginBottom: '1rem',
          borderRadius: '4px',
          border: '1px solid #e0e0e0'
        }}>
          <strong>White Theme (default)</strong>
          <p style={{ margin: '0.5rem 0', fontSize: '0.875rem' }}>
            Background: {themes.white.background}<br />
            Text Primary: {themes.white.textPrimary}
          </p>
        </div>

        <div style={{
          padding: '1rem',
          backgroundColor: themes.g90.background,
          color: themes.g90.textPrimary,
          borderRadius: '4px',
        }}>
          <strong>G90 Theme (dark mode)</strong>
          <p style={{ margin: '0.5rem 0', fontSize: '0.875rem' }}>
            Background: {themes.g90.background}<br />
            Text Primary: {themes.g90.textPrimary}
          </p>
        </div>
      </Card>
    </div>
  );
}

export default TokensExample;
