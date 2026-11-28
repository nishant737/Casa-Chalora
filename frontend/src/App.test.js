import fs from 'fs';
import path from 'path';
import { render, screen } from '@testing-library/react';
import App from './App';
import FAQ from './faq';

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('renders every section of the one-page site', () => {
  render(<App />);
  ['villa', 'amenities', 'gallery', 'stay', 'enquire', 'location', 'faq'].forEach(id => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
  expect(screen.getByRole('button', { name: /send dates on whatsapp/i })).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
});

test('FAQ structured data in index.html matches the FAQ on the page', () => {
  const htmlFile = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
  const json = htmlFile.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
  const graph = JSON.parse(json)['@graph'];
  const faqPage = graph.find(n => n['@type'] === 'FAQPage');
  const fromSchema = faqPage.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));
  expect(fromSchema).toEqual(FAQ);
});
