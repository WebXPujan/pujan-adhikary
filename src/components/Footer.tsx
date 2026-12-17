import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const pages = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'My mind', href: '/experiments' },
  { name: 'Blog', href: '/blog' },
];

const socials = [
  { name: 'GitHub', href: 'https://github.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/webxpujan' },
  { name: 'Behance', href: 'https://www.behance.net/WebXPujan' },
  { name: 'Email', href: 'mailto:contact@pujan.design' },
];

const linkStyle = 'inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-10 md:py-12">
      <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-[auto_1fr_1fr] md:gap-12">
        <Link to="/" aria-label="Pujan Adhikary — Home" className="w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          <Logo size="md" />
        </Link>
        <nav aria-label="Footer navigation">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground">Explore</h2>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {pages.map(page => (
              <li key={page.href}><Link className={linkStyle} to={page.href}>{page.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Social links">
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground">Connect</h2>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {socials.map(social => (
              <li key={social.href}>
                <a
                  className={linkStyle}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {social.name}<ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-[1100px] text-xs text-muted-foreground">
        Design, writing, and code © 2026 Pujan Adhikary. All rights reserved.
      </p>
    </footer>
  );
}
