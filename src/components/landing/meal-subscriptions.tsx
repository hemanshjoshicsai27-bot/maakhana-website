'use client';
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
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const hoverVariants = {
  hover: {
    scale: 1.03,
    translateY: -6,
    boxShadow: '0 10px 20px rgba(0,0,0,0.08)',
  },
};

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
        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {subscriptions.map((sub) => {
            const image = PlaceHolderImages.find((img) => img.id === sub.imageId);
            return (
              <motion.div
                key={sub.name}
                variants={cardVariants}
                whileHover="hover"
                className="h-full"
              >
                <motion.div variants={hoverVariants} className="h-full">
                  <Card className="flex flex-col overflow-hidden h-full">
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
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

    