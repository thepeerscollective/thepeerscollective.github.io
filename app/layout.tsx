import type { Metadata, Viewport } from 'next';
// fonty peers: nagłówki darumadrop one, tekst shantell sans, etykiety martian mono, notatki sedgwick ave display
import '@fontsource/darumadrop-one/400.css';
import '@fontsource/shantell-sans/400.css';
import '@fontsource/shantell-sans/500.css';
import '@fontsource/shantell-sans/600.css';
import '@fontsource/sedgwick-ave-display/400.css';
import './globals.css';
import Count from '@/components/Count';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: 'peerscollective | web design, branding & instagram, kraków',
  description: 'web design, brand identity, instagram and photo shoots for businesses that don\'t want to look like everyone else: restaurants, cafés, salons, clinics, law firms, hotels, shops, personal brands. karina beers, kraków and remote.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'peerscollective', description: 'web design, branding & instagram. made by karina beers, kraków.', url: 'https://thepeerscollective.com', siteName: 'peerscollective', type: 'website', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'peerscollective | web design & creative direction' }] },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] },
};
const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': 'https://thepeerscollective.com/#studio',
      name: 'peerscollective',
      url: 'https://thepeerscollective.com',
      email: 'hello@thepeerscollective.com',
      image: 'https://thepeerscollective.com/og.jpg',
      description: 'websites, brands, instagram content and photo shoot art direction for businesses of any kind that do not want to look like everyone else: from food and beauty to clinics, law, hospitality, culture, retail, studios and services.',
      areaServed: [{ '@type': 'City', name: 'Kraków' }, { '@type': 'Country', name: 'Poland' }, 'Europe'],
      address: { '@type': 'PostalAddress', addressLocality: 'Kraków', addressCountry: 'PL' },
      knowsLanguage: ['pl', 'en'],
      founder: { '@id': 'https://thepeerscollective.com/#karina' },
      sameAs: ['https://www.instagram.com/thepeerscollective/'],
      makesOffer: ['website design and development', 'brand identity', 'instagram content', 'photo shoot art direction', 'packaging and print'].map((n) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })),
    },
    { '@type': 'Person', '@id': 'https://thepeerscollective.com/#karina', name: 'Karina Beers', jobTitle: 'web designer & creative director', worksFor: { '@id': 'https://thepeerscollective.com/#studio' } },
  ],
};
export const viewport: Viewport = { themeColor: '#170507', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
        {children}
        <Count />
        <script data-goatcounter="https://peerscollective.goatcounter.com/count" async src="https://gc.zgo.at/count.js" />
      </body>
    </html>
  );
}
