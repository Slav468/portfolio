import { Inter, JetBrains_Mono } from 'next/font/google';

// Значения подставляются в --font-sans / --font-mono (см. shared/styles/_tokens.scss)
// display: optional — без перекраски текста после загрузки шрифта: LCP не ждёт
// сеть. На медленной сети при первом визите текст рисуется системным шрифтом,
// со следующего визита — Inter (файл закэширован).
export const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'optional',
  variable: '--font-inter',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  display: 'optional',
  variable: '--font-jetbrains',
});
