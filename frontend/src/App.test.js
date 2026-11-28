import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('renders every section of the one-page site', () => {
  render(<App />);
  ['villa', 'amenities', 'gallery', 'stay', 'enquire', 'location'].forEach(id => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
  expect(screen.getByRole("button", { name: /send dates on whatsapp/i })).toBeInTheDocument();
});
