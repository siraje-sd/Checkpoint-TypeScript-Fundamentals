import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Elite Motors Garage title', () => {
  render(<App />);

  const titleElement = screen.getByRole('heading', { name: /🚗 Elite Motors Garage/i });
  expect(titleElement).toBeInTheDocument();
});

test('renders garage stats', () => {
  render(<App />);
  const statsElement = screen.getByText(/Total Cars:/i);
  expect(statsElement).toBeInTheDocument();
});
