'use client';

import { reviews } from '@/lib/data';
import {
  Card,
  CardContent,
} from '../ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const duplicatedReviews = [...reviews, ...reviews];

export default function CustomerReviews() {
  return (
    <section className="py-16 sm:py-24 overflow-hidden">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">
            Loved by Homes Across Jaipur
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Don&apos;t just take our word for it. Here&apos;s what our customers have to say.
          </p>
        </div>
      </div>
      <motion.div
        className="mt-12 flex gap-6"
        animate={{
          x: ['-0%', '-100%'],
          transition: {
            ease: 'linear',
            duration: 40,
            repeat: Infinity,
          },
        }}
      >
        <div className="flex flex-shrink-0 gap-6">
          {reviews.map((review, index) => (
            <ReviewCard key={`first-${index}`} review={review} />
          ))}
        </div>
        <div className="flex flex-shrink-0 gap-6">
          {reviews.map((review, index) => (
            <ReviewCard key={`second-${index}`} review={review} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  const image = PlaceHolderImages.find((img) => img.id === review.imageId);
  return (
    <Card className="w-[350px] flex-shrink-0 sm:w-[450px]">
      <CardContent className="flex flex-col justify-between p-6 h-full">
        <div>
          <div className="flex items-center gap-1">
            {Array(review.rating)
              .fill(0)
              .map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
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
  );
}