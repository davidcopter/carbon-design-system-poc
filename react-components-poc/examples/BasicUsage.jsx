// examples/BasicUsage.jsx
/**
 * Basic Usage Example
 * Demonstrates how to use the components in a simple form
 */

import React, { useState } from 'react';
import { Button, Input, Card } from '@company/react-components';

function BasicUsage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert('Form submitted successfully!');
      // Submit to your API here
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Card title="Sign In">
        <form onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            helperText="We'll never share your email with anyone else."
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            helperText="Must be at least 8 characters"
          />

          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
            <Button variant="primary" kind="submit">
              Sign In
            </Button>
            <Button variant="secondary">
              Cancel
            </Button>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <Button variant="ghost">
              Forgot password?
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default BasicUsage;
