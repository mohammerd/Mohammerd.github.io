import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { withBasePath } from '@/lib/utils';
import PlayPage from '../play/page';

describe('play page', () => {
  it('shows the three remaining games in the selection grid', () => {
    render(<PlayPage />);

    expect(screen.getByRole('heading', { name: 'Play' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Choose a game.' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Play AgroGuardAI' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Play Snake Game' }),
    ).toBeEnabled();
    expect(
      screen.getByRole('button', { name: 'Play PRISM BREAKER: Overdrive' }),
    ).toBeEnabled();
    expect(
      screen.getByRole('button', { name: 'Play Ludo Royale' }),
    ).toBeEnabled();
  });

  it('returns to the game library when Escape is pressed outside native fullscreen', () => {
    render(<PlayPage />);

    fireEvent.click(screen.getByRole('button', { name: 'Play Snake Game' }));
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(
      screen.getByRole('heading', { name: 'Choose a game.' }),
    ).toBeInTheDocument();
  });

  it.each([
    {
      card: 'Play PRISM BREAKER: Overdrive',
      title: 'PRISM BREAKER: Overdrive',
      region: 'Full-screen PRISM BREAKER: Overdrive game',
      path: '/games/prism-breaker.html',
    },
    {
      card: 'Play Ludo Royale',
      title: 'Ludo Royale',
      region: 'Full-screen Ludo Royale game',
      path: '/games/ludo-royale.html',
    },
  ])('opens $title from the game library', ({ card, title, region, path }) => {
    render(<PlayPage />);

    fireEvent.click(screen.getByRole('button', { name: card }));

    expect(screen.getByRole('region', { name: region })).toHaveClass(
      'play-game-screen',
    );
    expect(screen.getByTitle(title)).toHaveAttribute('src', withBasePath(path));
    expect((screen.getByTitle(title) as HTMLIFrameElement).style.height).toBe(
      'min(70vh, 720px)',
    );
    expect(
      screen.getByRole('link', { name: /Open in new tab/ }),
    ).toHaveAttribute('href', withBasePath(path));
  });

  it('loads the static Snake game when its card is selected', () => {
    render(<PlayPage />);

    fireEvent.click(screen.getByRole('button', { name: 'Play Snake Game' }));

    expect(
      screen.getByRole('region', { name: 'Full-screen Snake game' }),
    ).toHaveClass('play-game-screen');

    const gameFrame = screen.getByTitle('Snake Game');
    expect(gameFrame).toHaveAttribute('src', withBasePath('/Snakegame/'));
    expect(
      screen.getByRole('link', { name: /Open in new tab/ }),
    ).toHaveAttribute('href', withBasePath('/Snakegame/'));
  });
});
