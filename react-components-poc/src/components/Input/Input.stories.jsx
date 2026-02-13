// src/components/Input/Input.stories.jsx
import Input from './Input';

export default {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Input label',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    value: {
      control: 'text',
      description: 'Controlled input value',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel'],
      description: 'HTML input type',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the input',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display',
    },
    onChange: {
      action: 'changed',
      description: 'Change handler',
    },
  },
};

export const Default = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
  },
};

export const WithValue = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    value: 'user@example.com',
  },
};

export const WithHelperText = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    helperText: "We'll never share your email with anyone else.",
  },
};

export const WithError = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    error: 'Please enter a valid email address',
  },
};

export const Password = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    helperText: 'Must be at least 8 characters',
  },
};

export const Email = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'you@example.com',
  },
};

export const Disabled = {
  args: {
    label: 'Email',
    placeholder: 'Cannot edit this field',
    disabled: true,
    value: 'user@example.com',
  },
};

export const FormExample = {
  render: () => (
    <div style={{ maxWidth: '400px', padding: '1rem' }}>
      <Input
        label="Full Name"
        placeholder="John Doe"
        helperText="Enter your full name"
      />
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        error="Email is required"
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        helperText="Minimum 8 characters"
      />
    </div>
  ),
};
