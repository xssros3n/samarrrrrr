import { Inter } from 'next/font/google'
import './globals.css'

// Inter is the single typeface used everywhere on the site. Loading it through
// next/font exposes a CSS variable (`--font-inter`) we can reference from any
// global CSS rule, while `inter.className` applies it as the default font on
// the body so every component inherits it automatically.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata = {
  title: 'Samar Rathore — Best Video Editor in Rajasthan | Professional Video Editing',
  description:
    'Samar Rathore is a professional video editor from Jaipur, Rajasthan. Specializing in reels editing, cinematic editing, color grading, motion graphics & YouTube video editing. Recognized among the Top 50 Video Editors in Rajasthan.',
  keywords: [
    'Best Video Editor in Rajasthan',
    'Top Video Editor in Rajasthan',
    'Video Editor in Jaipur',
    'Professional Video Editor Rajasthan',
    'Reels Editor Rajasthan',
    'Cinematic Video Editor Jaipur',
    'YouTube Video Editor India',
    'Samar Rathore Video Editor',
  ],
  authors: [{ name: 'Samar Rathore' }],
  creator: 'Samar Rathore',
  icons: {
    icon: '/icon.png',
  },
  openGraph: {
    title: 'Samar Rathore — Best Video Editor in Rajasthan',
    description:
      'Professional video editing services by Samar Rathore from Jaipur, Rajasthan. Reels, cinematic edits, color grading, motion graphics & more.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Samar Rathore — Video Editor',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Samar Rathore — Best Video Editor in Rajasthan',
    description:
      'Professional video editing services — Reels, cinematic edits, color grading & motion graphics.',
  },
  other: {
    'geo.region': 'IN-RJ',
    'geo.placename': 'Jaipur, Rajasthan',
  },
}

// JSON-LD structured data for SEO — Person schema with video editor occupation
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Samar Rathore',
  jobTitle: 'Professional Video Editor',
  description:
    'Samar Rathore is a professional video editor from Jaipur, Rajasthan, specializing in reels editing, cinematic editing, color grading, and motion graphics.',
  url: typeof window !== 'undefined' ? window.location.origin : '',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/samar_x__01/',
  ],
  knowsAbout: [
    'Video Editing',
    'Reels Editing',
    'Cinematic Editing',
    'Color Grading',
    'Motion Graphics',
    'YouTube Video Editing',
    'Short Form Content',
  ],
}

// Tiny script that runs synchronously before the body paints. It reads the
// theme the user previously picked from localStorage and applies the
// corresponding `data-theme` attribute on the <html> element. Without this,
// the page would flash the default light theme for one frame on every reload
// when the user is using dark mode. Default is light when nothing is saved.
const themeBootstrap = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} data-theme="light">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
