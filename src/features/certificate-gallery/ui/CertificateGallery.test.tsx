import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { CertificateGallery, type GalleryItem } from './CertificateGallery';

const items: GalleryItem[] = [
  { file: '/certificates/first.jpg', caption: 'Первый курс — Udemy · 2025' },
  { file: '/certificates/second.jpg', caption: 'Второй курс — RS School · 2023' },
  { file: '/certificates/third.jpg', caption: 'Третий курс — GeekBrains · 2023' },
];

const render = (index: number | null) =>
  renderToStaticMarkup(
    <CertificateGallery
      items={items}
      index={index}
      onClose={() => {}}
      onIndexChange={() => {}}
    />,
  );

describe('CertificateGallery', () => {
  it('renders nothing to view when closed (index null)', () => {
    const html = render(null);
    expect(html).not.toContain('first.jpg');
    expect(html).not.toContain('1 / 3');
  });

  it('shows the certificate with caption and counter at the given index', () => {
    const html = render(1);
    expect(html).toContain('second.jpg');
    expect(html).toContain('Второй курс — RS School · 2023');
    expect(html).toContain('2 / 3');
  });

  it('disables navigation at the list edges', () => {
    expect(render(0)).toContain('disabled');
    const last = render(items.length - 1);
    expect(last).toContain('disabled');
    // в середине обе стрелки активны
    const middle = render(1);
    expect(middle.match(/disabled/g)?.length ?? 0).toBe(0);
  });
});
