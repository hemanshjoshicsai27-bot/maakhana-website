import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { categoryData, coupons } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BadgeCheck, IndianRupee } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function CategoryPage({ params }: { params: { category: string } }) {
  const { category } = params;
  const data = categoryData[category];

  if (!data) {
    notFound();
  }

  const heroImage = PlaceHolderImages.find((img) => img.id === data.heroImageId);
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative h-[50vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-headline text-4xl font-bold text-white drop-shadow-lg md:text-6xl">
            {categoryTitle} Meals
          </h1>
        </div>
      </section>

      {/* Coupons Section */}
      <section className="py-12 sm:py-16">
        <div className="container">
          <div className="text-center">
            <h2 className="font-headline text-2xl font-bold sm:text-3xl">Special Offers</h2>
            <p className="mt-2 text-muted-foreground">Just for our {categoryTitle} family.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {coupons.map((coupon) => (
              <Card key={coupon.code} className="bg-secondary/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BadgeCheck className="h-6 w-6 text-primary" />
                    {coupon.discount}
                  </CardTitle>
                  <CardDescription>{coupon.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <p className="text-sm font-semibold">
                    Use code: <span className="rounded-md bg-primary/20 px-2 py-1 font-mono text-primary">{coupon.code}</span>
                  </p>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Thali Options Section */}
      <section className="bg-background py-12 sm:py-16">
        <div className="container">
          <div className="text-center">
            <h2 className="font-headline text-2xl font-bold sm:text-3xl">Thali Options</h2>
            <p className="mt-2 text-muted-foreground">Choose the perfect meal plan for you.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.thalis.map((thali) => (
              <Card key={thali.name} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{thali.name}</CardTitle>
                  <p className="flex items-center pt-1 text-lg font-bold text-primary">
                    <IndianRupee className="h-5 w-5" />{thali.price}
                    <span className="ml-1 text-sm font-normal text-muted-foreground">/ meal</span>
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription>{thali.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={`/login?thaliName=${encodeURIComponent(thali.name)}&thaliPrice=${thali.price}`}>
                      Start Order
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
