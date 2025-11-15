import { reviews } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel';
import {
  Card,
  CardContent,
} from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';

export default function CustomerReviews() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">
            Loved by Homes Across Jaipur
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Don&apos;t just take our word for it. Here&apos;s what our customers have to say.
          </p>
        </div>
        <Carousel
          className="mt-12 w-full"
          opts={{
            align: 'start',
            loop: true,
          }}
        >
          <CarouselContent>
            {reviews.map((review, index) => {
              const image = PlaceHolderImages.find(
                (img) => img.id === review.imageId
              );
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="flex flex-col justify-between p-6 h-full">
                        <div>
                          <div className="flex items-center gap-1">
                            {Array(review.rating)
                              .fill(0)
                              .map((_, i) => (
                                <Star
                                  key={i}
                                  className="h-5 w-5 fill-primary text-primary"
                                />
                              ))}
                              {Array(5 - review.rating)
                              .fill(0)
                              .map((_, i) => (
                                <Star
                                  key={i}
                                  className="h-5 w-5 text-muted-foreground/50"
                                />
                              ))}
                          </div>
                          <p className="mt-4 text-foreground/90 italic">
                            &quot;{review.comment}&quot;
                          </p>
                        </div>
                        <div className="mt-6 flex items-center gap-4">
                          <Avatar>
                            {image && <AvatarImage src={image.imageUrl} alt={review.name} data-ai-hint={image.imageHint} />}
                            <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{review.name}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
