'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/bible-study', label: 'Bible study' },
  { href: '/devotion', label: 'Devotion' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/about', label: 'About' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <Link href="/" className="site-brand" aria-label="Pekan Christian Community home">
          <Image src="/logo.png" alt="" width={48} height={48} />
          <span>Pekan Christian<span className="brand-second">Community</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href}
              aria-current={(href === '/' ? pathname === '/' : pathname.startsWith(href)) ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <main id="main-content" className="site-main">{children}</main>
      <footer className="site-footer">
        <div><strong>Pekan Christian Community</strong><p>Connecting, supporting, and growing together in Christ.</p></div>
        <Link href="/about">Get to know our community</Link>
      </footer>
    </div>
  );
}
