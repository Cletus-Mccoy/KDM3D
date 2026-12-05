import type { ReactNode } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Diensten', href: '/#diensten' },
  { label: 'Contact', href: '/#contact' },
];

const footerLinkGroups = [{ title: 'Navigatie', links: navLinks }];

/** Header and footer for pages other than the two long landing pages. */
export default function SubpageShell({ children, links }: { children: ReactNode; links?: typeof navLinks }) {
  return (
    <div className="relative">
      <Navigation
        solid
        navLinks={links ?? navLinks}
        crossLink={{ label: '3D-Printservice →', to: '/maker' }}
      />
      <main id="inhoud">{children}</main>
      <Footer
        linkGroups={footerLinkGroups}
        crossLink={{ label: '3D-Printservice →', to: '/maker' }}
      />
    </div>
  );
}
