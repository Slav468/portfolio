import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { contacts, socials } from '@/entities/profile';
import { ContactCtaCard } from './ContactCtaCard';

describe('ContactCtaCard', () => {
  it('offers direct Telegram and email links instead of a form stub', () => {
    const html = renderToStaticMarkup(<ContactCtaCard />);
    const telegram = socials.find((item) => item.icon === 'telegram');
    const email = contacts.find((item) => item.icon === 'mail');

    expect(html).toContain(`href="${telegram?.href}"`);
    expect(html).toContain(`href="${email?.href}"`);
    expect(html).not.toContain('<form');
    expect(html).not.toContain('в разработке');
  });
});
