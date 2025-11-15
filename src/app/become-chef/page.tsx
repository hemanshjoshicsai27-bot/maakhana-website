'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, CookingPot, Home, Users } from 'lucide-react';
import Link from 'next/link';

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
});

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function BecomeChefPage() {
  const howItWorks = [
    { step: 1, title: 'Apply Online', description: 'Fill out our simple form with your details.' },
    { step: 2, title: 'Review + Training', description: 'Our team will review your application and provide food safety training.' },
    { step: 3, title: 'Start Cooking', description: 'Once approved, you can start sharing your meals with the community.' },
  ];

  const eligibility = [
    'Women aged 21+',
    'Must have a clean home-kitchen',
    'Basic hygiene knowledge is a must',
    'Valid ID and Address proof required',
    'Agreement to food safety rules',
  ];

  const values = [
      { title: 'Earn From Home', icon: Home, description: 'Turn your passion into a steady income stream, right from your kitchen.' },
      { title: 'Flexible Timings', icon: CookingPot, description: 'Cook when it suits you. Perfect for balancing family and work.' },
      { title: 'Cook with Love', icon: Users, description: 'Join a community of mothers who share a passion for authentic food.' },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <motion.section 
        className="relative min-h-[70vh] flex items-center justify-center text-center bg-gradient-to-br from-amber-100 to-rose-100 py-20"
        initial="hidden"
        animate="visible"
        variants={fadeIn()}
      >
        <div className="container z-10">
          <motion.h1 className="font-headline text-4xl font-bold md:text-6xl text-amber-900" variants={fadeIn(0.2)}>
            Become a Home Chef
          </motion.h1>
          <motion.p className="mt-4 max-w-2xl mx-auto text-lg text-amber-800/80 md:text-xl" variants={fadeIn(0.4)}>
            Turn your loving meals into an income. Simple. Safe. Supported.
          </motion.p>
          <motion.div className="mt-8 relative max-w-3xl mx-auto aspect-video rounded-xl shadow-2xl overflow-hidden" variants={fadeIn(0.6)}>
            <video 
              className="w-full h-full object-cover"
              src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline
            />
             <div className="absolute inset-0 bg-black/10"></div>
          </motion.div>
          <motion.div variants={fadeIn(0.8)}>
            <Button asChild size="lg" className="mt-12">
              <Link href="/become-chef/apply">Apply Now</Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Why Join Section */}
      <section className="py-20 md:py-28">
          <div className="container">
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                  {values.map((value) => (
                      <motion.div key={value.title} variants={fadeIn()}>
                           <Card className="h-full text-center">
                                <CardContent className="flex flex-col items-center justify-center p-8">
                                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                                        <value.icon className="h-10 w-10" />
                                    </div>
                                    <h3 className="mt-6 font-headline text-xl font-semibold">{value.title}</h3>
                                    <p className="mt-2 text-muted-foreground">{value.description}</p>
                                </CardContent>
                            </Card>
                      </motion.div>
                  ))}
              </motion.div>
          </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">How It Works</h2>
          </div>
          <motion.div 
            className="mt-12 relative flex flex-col md:flex-row justify-between items-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Dashed line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-primary/50 -translate-y-1/2"></div>
            
            {howItWorks.map((item, index) => (
              <motion.div key={item.step} className="relative flex flex-col items-center text-center p-4" variants={fadeIn()}>
                <div className="z-10 flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl shadow-lg">
                  {item.step}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground max-w-xs">{item.description}</p>
                 {/* Vertical line for mobile */}
                {index < howItWorks.length - 1 && <div className="md:hidden mt-4 h-12 w-0.5 border-l-2 border-dashed border-primary/50"></div>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">Are You Eligible?</h2>
              <p className="mt-4 text-muted-foreground">We are looking for passionate mothers who love to cook.</p>
            </div>
            <motion.ul 
              className="mt-12 space-y-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {eligibility.map((item, index) => (
                <motion.li key={index} className="flex items-start gap-3" variants={fadeIn()}>
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-lg text-muted-foreground">{item}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-primary/90 py-20 text-center text-white">
          <div className="container">
              <motion.h2
                className="font-headline text-3xl font-bold"
                initial={{opacity: 0}}
                whileInView={{opacity: 1}}
                viewport={{once: true}}
              >
                  Ready to start your journey?
              </motion.h2>
              <motion.p 
                className="mt-4 max-w-xl mx-auto text-lg opacity-90"
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0, transition: {delay: 0.2}}}
                viewport={{once: true}}
              >
                  If you have any questions, feel free to reach out. We're here to help.
              </motion.p>
              <motion.div
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0, transition: {delay: 0.4}}}
                viewport={{once: true}}
              >
                <Button asChild size="lg" variant="secondary" className="mt-8">
                  <Link href="https://wa.me/917976801537" target="_blank">WhatsApp us anytime</Link>
                </Button>
              </motion.div>
          </div>
      </section>
    </div>
  );
}

    