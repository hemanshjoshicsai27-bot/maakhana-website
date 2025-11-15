import { footerLinks } from '@/lib/data';
import Link from 'next/link';
import { MaakhanaLogo } from './icons';

export default function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95">
      <div className="container mx-auto grid max-w-screen-2xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center gap-2">
            <MaakhanaLogo className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-bold text-foreground">
              Maakhana
            </span>
          </Link>
          <p className="text-muted-foreground">Homely Meals by Real Mothers.</p>
          <p className="mt-4 text-sm font-medium">Built with love in Jaipur ❤️</p>
        </div>
        <div className="col-span-2 grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="mb-4 font-semibold tracking-wide text-foreground">
              Our Meals
            </h3>
            <ul className="space-y-3">
              {footerLinks.filter(link => ['Student Meals', 'Corporate', 'Elderly'].includes(link.name)).map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold tracking-wide text-foreground">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/#impact"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  Our Impact
                </Link>
              </li>
               <li>
                <Link
                  href="/#about"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold tracking-wide text-foreground">
              Get in Touch
            </h3>
            <ul className="space-y-3">
               {footerLinks.filter(link => ['Contact', 'WhatsApp'].includes(link.name)).map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
