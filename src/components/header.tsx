'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { MaakhanaLogo } from './icons';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { Menu, Phone } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useEffect, useState } from 'react';

export default function Header() {
  const isMobile = useIsMobile();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <SkeletonHeader />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <MaakhanaLogo className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold text-foreground">
            Maakhana
          </span>
        </Link>

        {isMobile ? <MobileNav /> : <DesktopNav />}
      </div>
    </header>
  );
}

function DesktopNav() {
  return (
    <div className="flex items-center gap-6">
      <nav className="flex items-center gap-6 text-sm">
        <Link
            href="/about"
            className="font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            About Us
        </Link>
        <Link
            href="/become-chef"
            className="font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Become a Maakhana
        </Link>
      </nav>
      <Button asChild>
        <Link href="/#subscriptions">Subscribe Now</Link>
      </Button>
    </div>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>
            <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
              <MaakhanaLogo className="h-7 w-7 text-primary" />
              <span className="font-headline text-lg font-bold text-foreground">
                Maakhana
              </span>
            </Link>
          </SheetTitle>
        </SheetHeader>
        <div className="mt-8 flex flex-col gap-4">
           <Link
              href="/about"
              className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
              onClick={() => setOpen(false)}
            >
              About Us
            </Link>
             <Link
              href="/become-chef"
              className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
              onClick={() => setOpen(false)}
            >
              Become a Maakhana
            </Link>
          <Button size="lg" className="mt-4" asChild>
            <Link href="/#subscriptions" onClick={() => setOpen(false)}>Subscribe Now</Link>
          </Button>
          <Button size="lg" variant="outline" className="mt-2" asChild>
            <Link href="tel:123-456-7890">
              <Phone className="mr-2 h-4 w-4" />
              Contact Us
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function SkeletonHeader() {
  return (
    <>
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-muted"></div>
        <div className="h-6 w-24 rounded-md bg-muted"></div>
      </div>
      <div className="flex items-center gap-4">
         <div className="h-6 w-24 rounded-md bg-muted hidden md:block"></div>
         <div className="h-6 w-24 rounded-md bg-muted hidden md:block"></div>
         <div className="h-8 w-28 rounded-md bg-muted"></div>
      </div>
    </>
  );
}
