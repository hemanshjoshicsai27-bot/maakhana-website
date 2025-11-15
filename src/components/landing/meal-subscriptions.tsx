import { subscriptions } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import Link from 'next/link';

export default function MealSubscriptions() {
  return (
    <section id="subscriptions" className="bg-secondary py-16 sm:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">
            Our Meal Subscriptions
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Choose from a variety of thalis, each prepared with the freshest ingredients and a whole lot of love.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {subscriptions.map((sub) => {
            const image = PlaceHolderImages.find((img) => img.id === sub.imageId);
            return (
              <Card key={sub.name} className="flex flex-col overflow-hidden">
                <CardHeader className="p-0">
                  <div className="relative aspect-[4/3] w-full">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex-1 p-6">
                  <CardTitle className="font-headline text-xl font-semibold">{sub.name}</CardTitle>
                  <CardDescription className="mt-2">{sub.description}</CardDescription>
                </CardContent>
                <CardFooter className="flex items-center justify-end p-6 pt-0">
                  <Button asChild variant="outline">
                     <Link href={`/subscription/${sub.id}`}>View Details</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
