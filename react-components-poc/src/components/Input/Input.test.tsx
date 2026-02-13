import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from '@jest/globals';
import '@testing-library/jest-dom';
import Input from '../components/Input';

describe('Input', () => {
  it('renders input element', () => {
    render(<Input />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders with label', () => {
    render(<Input label="Email" id="email-input" />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toHaveAttribute('id', 'email-input');
  });

  it('applies error styling', () => {
    const { container } = render(<Input error />);
    const input = container.querySelector('input');
    expect(input).toHaveClass('border-red-60');
  });

  it('applies default styling when not error', () => {
    const { container } = render(<Input error={false} />);
    const input = container.querySelector('input');
    expect(input).toHaveClass('border-semanticBorderDefault');
  });

  it('applies type attribute', () => {
    render(<Input type="email" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'email');
  });

  it('applies size classes', () => {
    const { container } = render(<Input size="lg" />);
    const input = container.querySelector('input');
    expect(input).toHaveClass('px-4');
    expect(input).toHaveClass('py-3');
  });

  it('passes through value and onChange', () => {
    const handleChange = jest.fn();
    render(<Input value="test" onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveValue('test');
    input.click();
    input.value = 'new value';
    input.dispatchEvent(new Event('change', { bubbles: true }));
    expect(handleChange).toHaveBeenCalled();
  });
});
