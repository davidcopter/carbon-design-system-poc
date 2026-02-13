// src/components/Card/Card.stories.jsx
import Card from './Card';

export default {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Card title',
    },
    variant: {
      control: 'select',
      options: ['default', 'interactive', 'clickable'],
      description: 'Card visual variant',
    },
    onClick: {
      action: 'clicked',
      description: 'Click handler (for clickable variant)',
    },
  },
};

export const Default = {
  args: {
    title: 'Card Title',
    children: 'This is the card content. You can put any content here.',
  },
};

export const WithRichContent = {
  args: {
    title: 'Rich Content Card',
    children: (
      <div>
        <p>This card contains multiple elements:</p>
        <ul>
          <li>Item 1</li>
          <li>Item 2</li>
          <li>Item 3</li>
        </ul>
        <p>End of content.</p>
      </div>
    ),
  },
};

export const Interactive = {
  args: {
    title: 'Interactive Card',
    variant: 'interactive',
    children: (
      <div>
        <p>This card has interactive styling.</p>
        <p>Hover over it to see the effect!</p>
      </div>
    ),
  },
};

export const Clickable = {
  args: {
    title: 'Clickable Card',
    variant: 'clickable',
    onClick: () => alert('Card clicked!'),
    children: (
      <div>
        <p>Click this card to trigger an action.</p>
        <p>Great for navigation cards!</p>
      </div>
    ),
  },
};

export const WithoutTitle = {
  args: {
    children: (
      <div>
        <p>Card without a title.</p>
        <p>Sometimes you just need a container.</p>
      </div>
    ),
  },
};

export const CardWithInput = {
  args: {
    title: 'Search Card',
    children: (
      <div>
        <input
          type="text"
          placeholder="Search..."
          style={{
            width: '100%',
            padding: '0.5rem',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        />
      </div>
    ),
  },
};

export const MultipleCards = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Card title="Card 1">
        <p>First card content</p>
      </Card>
      <Card title="Card 2">
        <p>Second card content</p>
      </Card>
      <Card title="Card 3" variant="interactive">
        <p>Interactive card</p>
      </Card>
    </div>
  ),
};
