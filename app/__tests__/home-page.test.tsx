import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import HomePage from '../page';

describe('homepage', () => {
  it('introduces Muhammad and shows the four independent projects', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', { name: 'Muhammad Zakari' }),
    ).toBeInTheDocument();

    for (const name of [
      'AgroGuardAI',
      'Hypervisor-Zero',
      'Atlas Quant',
      'Salsabil',
    ]) {
      expect(
        screen.getByRole('link', { name: 'Read more about ' + name }),
      ).toBeInTheDocument();
    }
  });

  it('keeps the homepage focused on projects without embedding the farm game', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('link', { name: 'Read more about AgroGuardAI' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Build a working farm.' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('region', { name: 'AgroGuardAI farm simulator' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /Game details/ }),
    ).not.toBeInTheDocument();
  });

  it('features the newest essay and links to the full writing register', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', { name: 'Latest writing' }),
    ).toBeInTheDocument();

    const essay = screen.getByRole('link', {
      name: 'Read essay: When Knowledge Becomes Accessible, What Is the Purpose of College?',
    });
    expect(essay.getAttribute('href')).toMatch(
      /\/writing\/when-knowledge-becomes-accessible\/?$/,
    );

    expect(
      screen.getByRole('link', { name: /All writing/ }).getAttribute('href'),
    ).toMatch(/\/writing\/?$/);
  });

  it('offers a link to the full project register', () => {
    render(<HomePage />);
    const link = screen.getByRole('link', { name: /All projects/ });

    expect(link.getAttribute('href')).toMatch(/\/projects\/?$/);
  });
});
