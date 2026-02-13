import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from '@jest/globals';
import '@testing-library/jest-dom';
import Button from '../components/Button';

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('applies default primary variant', () => {
    const { container } = render(<Button>Primary Button</Button>);
    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-semanticPrimary');
  });

  it('applies secondary variant', () => {
    const { container } = render(<Button variant="secondary">Secondary Button</Button>);
    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-gray-20');
  });

  it('applies danger variant', () => {
    const { container } = render(<Button variant="danger">Danger Button</Button>);
    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-red-60');
  });

  it('applies size classes', () => {
    const { container } = render(<Button size="lg">Large Button</Button>);
    const button = container.querySelector('button');
    expect(button).toHaveClass('px-6');
    expect(button).toHaveClass('py-3');
  });

  it('can be disabled', () => {
    render(<Button disabled>Disabled Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveClass('disabled:opacity-50');
  });

  it('passes through additional className', () => {
    const { container } = render(<Button className="mt-4">Button</Button>);
    const button = container.querySelector('button');
    expect(button).toHaveClass('mt-4');
  });
});
