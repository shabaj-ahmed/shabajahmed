// Central site configuration. Update these values in one place.

export const site = {
  name: 'Shabaj Ahmed',
  role: 'Embedded Software Engineer',
  // One paragraph. Used as the meta description and social preview text on
  // every page, so keep it broad rather than tied to one domain.
  intro:
    'Engineer working across mechanical, electronics, embedded software, robotics and systems engineering. I build health and assistive technology and research how people use it. PhD in Human-Robot Interaction from the University of Bristol.',
  location: 'United Kingdom',
  // No email address is published anywhere on the site. Enquiries come
  // through the Netlify-backed form at /contact instead, which keeps the
  // address off the page and out of reach of scrapers.
  contactPath: '/contact',
  // Set this once the site is deployed so Open Graph tags resolve correctly.
  url: 'https://shabajahmed.com',
} as const;

export type SocialLink = {
  name: string;
  href: string;
  icon: string;
};

export const socials: SocialLink[] = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohammed-shabaj-ahmed/',
    icon: '/icons/linkedin.png',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/shabaj-ahmed',
    icon: '/icons/github.png',
  },
  {
    name: 'ORCID',
    href: 'https://orcid.org/0009-0006-6803-6108',
    icon: '/icons/orcid.png',
  },
  {
    name: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=EyG48NUAAAAJ&hl=en',
    icon: '/icons/google-scholar.png',
  },
];
