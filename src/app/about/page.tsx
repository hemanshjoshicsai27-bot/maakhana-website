'use client';

import { motion, useInView, useAnimate } from 'framer-motion';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { stats } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { HeartHandshake, Utensils, Truck, Users } from 'lucide-react';
import { JaipurMap } from '@/components/icons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
};

const slideUp = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const slideInLeft = {
  hidden: { x: -50, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
};

const slideInRight = {
  hidden: { x: 50, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const valueCardVariants = {
  rest: { scale: 1, boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)' },
  hover: { scale: 1.05, boxShadow: '0px 10px 15px rgba(0, 0, 0, 0.1)' },
};

function AnimatedCounter({ to, suffix }: { to: number; suffix: string }) {
    const [scope, animate] = useAnimate();
    const isInView = useInView(scope, { once: true, margin: "-50px" });
  
    useEffect(() => {
      if (isInView) {
        animate(0, to, {
          duration: 2,
          onUpdate: (latest) => {
            if (scope.current) {
              scope.current.textContent = `${Math.round(latest).toLocaleString()}${suffix}`;
            }
          },
        });
      }
    }, [isInView, to, suffix, scope, animate]);
  
    return <span ref={scope}>0{suffix}</span>;
}


export default function AboutPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');
  const purposeImage = PlaceHolderImages.find((img) => img.id === 'about-purpose');
  const visionImage = PlaceHolderImages.find((img) => img.id === 'about-vision');

  const pageValues = [
    { title: 'Care', icon: HeartHandshake, description: 'Every meal is prepared with utmost care and hygiene.' },
    { title: 'Homely', icon: Utensils, description: 'The authentic taste of home, in every single bite.' },
    { title: 'Mothers', icon: Users, description: 'Empowering mothers, our cherished home chefs.' },
    { title: 'Delivery', icon: Truck, description: 'Timely and reliable delivery to your doorstep.' },
  ];
  
  return (
    <div className="overflow-x-hidden">
      {/* Section A: Hero */}
      <motion.section
        className="relative flex min-h-[70vh] items-center justify-center bg-secondary/30 py-20 text-center"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
            <motion.div 
              className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
                transition: { duration: 20, repeat: Infinity, ease: "linear" }
              }}
            />
            <motion.div 
              className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, -90, 0],
                transition: { duration: 25, repeat: Infinity, ease: "linear" }
              }}
            />
        </div>
        <div className="container relative z-10">
          <motion.h1
            className="font-headline text-4xl font-bold leading-tight drop-shadow-sm md:text-6xl"
            variants={slideUp}
          >
            The Story of Maakhana
          </motion.h1>
          <motion.p
            className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground md:text-xl"
            variants={slideUp}
            initial={{ ...slideUp.hidden, transition: { delay: 0.2 } }}
            animate={{ ...slideUp.visible, transition: { delay: 0.2, duration: 0.6 } }}
          >
            It all started with a simple idea: what if everyone could enjoy the warmth and love of a mother’s cooking, even when they are away from home?
          </motion.p>
          {heroImage && (
             <motion.div 
                className="relative mx-auto mt-12 h-64 w-full max-w-4xl rounded-xl shadow-2xl"
                variants={slideUp}
                initial={{ ...slideUp.hidden, transition: { delay: 0.4 } }}
                animate={{ ...slideUp.visible, transition: { delay: 0.4, duration: 0.6 } }}
              >
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-xl"
                    data-ai-hint={heroImage.imageHint}
                />
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Section B: Our Purpose */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Purpose</h2>
            <p className="mt-4 text-muted-foreground">
              Maakhana was born from a desire to bridge the distance between you and the comforting taste of "Maa ke haath ka khaana" (food cooked by a mother's hands). We are a community of real mothers in Jaipur who pour their love and expertise into every meal. 
            </p>
            <p className="mt-4 text-muted-foreground">
              We believe that food is more than just sustenance; it’s an emotion, a memory, and a hug in a tiffin box. Our mission is to deliver not just food, but a feeling of home to students, professionals, and the elderly.
            </p>
          </motion.div>
          {purposeImage && (
            <motion.div 
              className="relative aspect-square h-auto w-full max-w-md mx-auto"
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Image
                src={purposeImage.imageUrl}
                alt={purposeImage.description}
                layout="fill"
                objectFit="cover"
                className="rounded-xl shadow-lg"
                data-ai-hint={purposeImage.imageHint}
              />
            </motion.div>
          )}
        </div>
      </section>

       {/* Spreading Homely Happiness Section */}
      <section className="bg-secondary/30 py-16 sm:py-24">
        <div className="container">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
                <h2 className="font-headline text-3xl font-bold sm:text-4xl">
                Spreading Homely Happiness
                </h2>
                <p className="text-muted-foreground">
                We started with a simple mission: to deliver the warmth of a
                mother&apos;s cooking to every doorstep. Today, our community of home chefs is
                the heart of our service, nourishing thousands across Jaipur.
                </p>
                <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-lg bg-background p-4 shadow-sm">
                    <p className="font-headline text-3xl font-bold text-primary">
                        {stat.label === 'Meals Delivered' ? (
                            <AnimatedCounter to={30000} suffix="+" />
                        ) : (
                            stat.value
                        )}
                    </p>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">
                        {stat.label}
                    </p>
                    </div>
                ))}
                </div>
                 <Button asChild>
                    <Link href="/become-chef">Join Our Chef Community</Link>
                </Button>
            </div>
            <div className="flex items-center justify-center">
                <JaipurMap className="w-full max-w-md" />
            </div>
            </div>
        </div>
        </section>


      {/* Section D: Our Vision */}
      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {visionImage && (
            <motion.div 
              className="relative aspect-square h-auto w-full max-w-md mx-auto order-last md:order-first"
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Image
                src={visionImage.imageUrl}
                alt={visionImage.description}
                layout="fill"
                objectFit="cover"
                className="rounded-xl shadow-lg"
                data-ai-hint={visionImage.imageHint}
              />
            </motion.div>
          )}
          <motion.div
            className="order-first md:order-last"
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Vision for Tomorrow</h2>
            <p className="mt-4 text-muted-foreground">
              Our dream is to build India's largest network of home chefs, empowering countless mothers to become self-reliant while spreading the joy of homely meals across the nation.
            </p>
            <p className="mt-4 text-muted-foreground">
              We envision a future where no one has to miss out on the comfort of home-cooked food, no matter where they are. We are committed to growing our Maakhana family, one city at a time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section E: Values Strip */}
      <section className="bg-background py-20 md:py-28">
          <div className="container">
              <div className="text-center">
                  <h2 className="font-headline text-3xl font-bold md:text-4xl">The Pillars of Maakhana</h2>
                  <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                      These are the values that guide every decision we make and every meal we deliver.
                  </p>
              </div>
              <motion.div 
                className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                  {pageValues.map((value) => (
                      <motion.div
                          key={value.title}
                          variants={slideUp}
                          whileHover="hover"
                          initial="rest"
                          animate="rest"
                      >
                           <motion.div variants={valueCardVariants} className="h-full">
                            <Card className="h-full text-center">
                                <CardContent className="flex flex-col items-center justify-center p-6">
                                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                                        <value.icon className="h-8 w-8" />
                                    </div>
                                    <h3 className="mt-4 font-headline text-xl font-semibold">{value.title}</h3>
                                    <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                                </CardContent>
                            </Card>
                          </motion.div>
                      </motion.div>
                  ))}
              </motion.div>
          </div>
      </section>

      {/* Section F: Emotional Footer Quote */}
      <section className="bg-secondary/30 py-20 text-center">
          <div className="container">
              <motion.p 
                className="font-headline text-2xl italic text-foreground/80 md:text-3xl"
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
              >
                  &ldquo;Cooking is love made visible.&rdquo;
              </motion.p>
          </div>
      </section>
    </div>
  );
}

    