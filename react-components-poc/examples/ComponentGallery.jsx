// examples/ComponentGallery.jsx
/**
 * Component Gallery Example
 * Shows all available components and their variants
 */

import React from 'react';
import { Button, Input, Card } from '@company/react-components';

function ComponentGallery() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem' }}>Component Gallery</h1>

      {/* Button Variants */}
      <Card title="Button Variants">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="ghost-danger">Ghost Danger</Button>
        </div>

        <h3 style={{ marginBottom: '0.5rem' }}>Button Sizes</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <Button variant="primary" size="small">Small</Button>
          <Button variant="primary" size="default">Default</Button>
          <Button variant="primary" size="large">Large</Button>
        </div>

        <h3 style={{ marginBottom: '0.5rem', marginTop: '1rem' }}>Button States</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Button variant="primary">Normal</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
      </Card>

      {/* Input Variants */}
      <Card title="Input Variants" style={{ marginTop: '2rem' }}>
        <Input
          label="Default Input"
          placeholder="Enter text..."
        />

        <Input
          label="Input with Helper Text"
          placeholder="Enter text..."
          helperText="This text helps explain the input purpose"
        />

        <Input
          label="Input with Error"
          placeholder="Enter text..."
          error="This field has an error"
        />

        <Input
          label="Disabled Input"
          placeholder="Cannot edit this"
          disabled
        />

        <Input
          label="Password Input"
          type="password"
          placeholder="Enter password"
        />

        <Input
          label="Email Input"
          type="email"
          placeholder="you@example.com"
        />
      </Card>

      {/* Card Variants */}
      <Card title="Card Variants" style={{ marginTop: '2rem' }}>
        <Card>
          <h3>Default Card</h3>
          <p>This is a default card variant.</p>
        </Card>

        <Card variant="interactive" style={{ marginTop: '1rem' }}>
          <h3>Interactive Card</h3>
          <p>This card has interactive styling (hover effects).</p>
        </Card>
      </Card>

      {/* Combined Example */}
      <Card title="Combined Example" style={{ marginTop: '2rem' }}>
        <Input
          label="Search"
          placeholder="Search for something..."
          helperText="Type to search"
        />

        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
          <Button variant="primary">Search</Button>
          <Button variant="ghost">Clear</Button>
        </div>
      </Card>
    </div>
  );
}

export default ComponentGallery;
