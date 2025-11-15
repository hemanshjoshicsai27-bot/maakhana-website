import { stats } from '@/lib/data';
import { JaipurMap } from '../icons';
import { Button } from '../ui/button';
import Link from 'next/link';

export default function ImpactSection() {
  return (
    <section id="impact" className="bg-secondary/30 py-16 sm:py-24">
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
                    {stat.value}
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
  );
}

    