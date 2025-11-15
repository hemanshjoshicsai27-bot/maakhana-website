'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { heroHeadlines } from '@/lib/data';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  const heroImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith('hero-')
  );

  return (
    <section className="relative h-[80dvh] w-full md:h-[90dvh]">
      <Carousel
        className="h-full w-full"
        opts={{ loop: true }}
        plugins={[Autoplay({ delay: 5000 })]}
      >
        <CarouselContent>
          {heroImages.map((image, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[80dvh] w-full md:h-[90dvh]">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
        <div className="container px-4">
          <h1 className="font-headline text-4xl font-bold leading-tight drop-shadow-lg md:text-6xl lg:text-7xl">
            {heroHeadlines[0]}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-white/90 drop-shadow-md md:text-xl">
            Daily meals made by 50+ home-chefs across Jaipur.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <Link href="/#subscriptions">
                Explore Meals <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/#subscriptions">Subscribe Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
