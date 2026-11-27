import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import PublicLayoutChrome from '@/components/layout/PublicLayoutChrome';

const headingFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const bodyFont = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#00468E',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: {
    default: 'Programmers Point | IT Training Institute in Indore — 100% Placement Support',
    template: '%s | Programmers Point Indore',
  },
  description:
    'Programmers Point is India’s trusted IT training institute in Indore offering MERN Full Stack, Python, Java, Data Science, AI & Machine Learning, Cloud and Software Testing with 100% placement assistance.',
  keywords: [
    'IT Training Institute in Indore',
    'Best Software Training Institute in Indore',
    'Python Course in Indore',
    'Full Stack Web Development Course Indore',
    'MERN Stack Training Indore',
    'Java Full Stack Training Indore',
    'Data Science Course in Indore',
    'Software Testing Course Indore',
    'Programmers Point Indore',
  ],
  authors: [{ name: 'Programmers Point' }],
  creator: 'Programmers Point Education PVT LTD',
  metadataBase: new URL('https://programmerspoint.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://programmerspoint.in',
    title: 'Programmers Point | Premier IT Training Institute in Indore',
    description:
      'Learn in-demand software skills from industry architects. 15+ live projects, 500+ hiring partners and dedicated placement cell.',
    siteName: 'Programmers Point',
    images: [
      {
        url: '/images/hero-student.jpg',
        width: 1200,
        height: 630,
        alt: 'Programmers Point IT Training Institute Indore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Programmers Point | Leading IT Training Institute Indore',
    description:
      'Hands-on MERN, Python, Java, Data Science & AI training in Indore with 100% placement support.',
    images: ['/images/hero-student.jpg'],
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Programmers Point',
    url: 'https://programmerspoint.in',
    logo: 'https://programmerspoint.in/images/logo.png',
    description:
      'Premier IT training institute in Indore offering professional courses in MERN Stack, Python, Java, Data Science, AI/ML, Cloud Computing and Software Testing with 100% placement assistance.',
    telephone: '+91-9340785115',
    email: 'info@programmerspoint.in',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bhawarkua Main Road, Near Tower Square',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      postalCode: '452001',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 22.6934,
      longitude: 75.8679,
    },
    sameAs: [
      'https://www.facebook.com/programmerspoint',
      'https://www.instagram.com/programmerspoint',
      'https://www.linkedin.com/company/programmerspoint',
      'https://www.youtube.com/@programmerspoint',
    ],
  };

  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <PublicLayoutChrome>{children}</PublicLayoutChrome>
      </body>
    </html>
  );
}
