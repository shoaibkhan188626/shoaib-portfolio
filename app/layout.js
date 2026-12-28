import './globals.css';
import { Inter, JetBrains_Mono } from 'next/font/google';

/* Inter/JetBrains self-hosted by next/font. EB Garamond via Google
   Fonts stylesheet (next/font axes config breaks the build). */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
});

export const viewport = {
  width: 'device-width', initialScale: 1, viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
};

export const metadata = {
  metadataBase: new URL('https://shoaibkhan188626.github.io/shoaib-portfolio/'),
  title: 'Shoaib Ullah Khan — Full Stack MERN Developer',
  description: 'Full Stack MERN Developer. React, React Native, Node.js — production healthcare, mobility and media apps. Open to remote worldwide, immediate joiner.',
  openGraph: {
    title: 'Shoaib Ullah Khan — Full Stack MERN Developer',
    description: 'React, React Native, Node.js — production healthcare, mobility and media apps. Open to remote worldwide, immediate joiner.',
    url: 'https://shoaibkhan188626.github.io/shoaib-portfolio/',
    siteName: 'Shoaib Ullah Khan',
    type: 'website',
    images: [{ url: 'https://shoaibkhan188626.github.io/shoaib-portfolio/og-image.png', width: 1200, height: 630, alt: 'Shoaib Ullah Khan — Full Stack MERN Developer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shoaib Ullah Khan — Full Stack MERN Developer',
    description: 'React, React Native, Node.js — production healthcare, mobility and media apps. Open to remote worldwide, immediate joiner.',
    images: ['https://shoaibkhan188626.github.io/shoaib-portfolio/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..800;1,400..800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){document.documentElement.classList.add('js');try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t;}catch(e){}})();` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
