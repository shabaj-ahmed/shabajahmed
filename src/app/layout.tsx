import type { Metadata } from 'next';
import './ui/globals.css';
import { inter } from './ui/fonts';
import SideNav from './ui/sidenav';
import MobileHeader from './ui/mobile-header';
import SiteFooter from './ui/site-footer';
import { site } from '@/content/site';
import { getArticles } from '@/content/mdx';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, ${site.role}`,
    // Page titles become e.g. "Projects | Shabaj Ahmed".
    template: `%s | ${site.name}`,
  },
  description: site.intro,
  keywords: [
    'Embedded Software Engineer',
    'Human-Robot Interaction',
    'Socially Assistive Robotics',
    'Assistive Technology',
    'Embedded Systems',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: site.url,
    siteName: site.name,
    title: `${site.name}, ${site.role}`,
    description: site.intro,
    images: [{ url: '/profile_picture.jpg', width: 800, height: 800, alt: site.name }],
  },
  twitter: {
    card: 'summary',
    title: `${site.name}, ${site.role}`,
    description: site.intro,
    images: ['/profile_picture.jpg'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The Articles tab stays hidden until there is something to read. Resolved
  // here, on the server, because the nav is a client component and cannot
  // touch the filesystem itself.
  const showArticles = getArticles().length > 0;

  return (
    <html lang="en-GB" className={inter.variable}>
      <body className="min-h-dvh bg-bg font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-dim focus:px-4 focus:py-2 focus:text-accent-strong"
        >
          Skip to content
        </a>

        <SideNav showArticles={showArticles} />
        <MobileHeader showArticles={showArticles} />

        <div className="md:pl-[17rem]">
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
