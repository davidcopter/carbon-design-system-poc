import React from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from '@company/react-components';
import { Input } from '@company/react-components';
import { Card } from '@company/react-components';

function App() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  return (
    <div className="min-h-screen bg-semanticBackgroundAlt p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-semanticTextPrimary mb-8">
          IBM Carbon Design System POC
        </h1>

        {/* Buttons Example */}
        <Card elevation="md" padding="lg">
          <h2 className="text-xl font-semibold text-semanticTextPrimary mb-4">
            Buttons
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <Button variant="primary" size="sm">
                Primary Small
              </Button>
              <Button variant="primary" size="md">
                Primary Medium
              </Button>
              <Button variant="primary" size="lg">
                Primary Large
              </Button>
            </div>

            <div className="flex gap-4">
              <Button variant="secondary" size="md">
                Secondary
              </Button>
              <Button variant="ghost" size="md">
                Ghost
              </Button>
              <Button variant="danger" size="md">
                Danger
              </Button>
            </div>
          </div>
        </Card>

        {/* Inputs Example */}
        <Card elevation="md" padding="lg">
          <h2 className="text-xl font-semibold text-semanticTextPrimary mb-4">
            Inputs
          </h2>
          <div className="space-y-4">
            <Input
              type="email"
              label="Email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size="md"
            />

            <Input
              type="password"
              label="Password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              size="md"
            />

            <Input
              type="text"
              label="With Error"
              placeholder="This field has an error"
              error={true}
              size="md"
            />
          </div>
        </Card>

        {/* Card Examples */}
        <Card elevation="base" padding="md">
          <h2 className="text-xl font-semibold text-semanticTextPrimary mb-4">
            Card Elevations
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <Card elevation="none" padding="md">
              <p className="text-sm text-semanticTextSecondary">No Shadow</p>
            </Card>
            <Card elevation="sm" padding="md">
              <p className="text-sm text-semanticTextSecondary">Small Shadow</p>
            </Card>
            <Card elevation="base" padding="md">
              <p className="text-sm text-semanticTextSecondary">Base Shadow</p>
            </Card>
            <Card elevation="md" padding="md">
              <p className="text-sm text-semanticTextSecondary">Medium Shadow</p>
            </Card>
            <Card elevation="lg" padding="md">
              <p className="text-sm text-semanticTextSecondary">Large Shadow</p>
            </Card>
            <Card elevation="xl" padding="md">
              <p className="text-sm text-semanticTextSecondary">Extra Large</p>
            </Card>
          </div>
        </Card>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
