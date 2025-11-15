import type { SVGProps } from 'react';

export function MaakhanaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      {...props}
    >
      <g fill="currentColor">
        <path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88Z" />
        <path d="M188 88a12 12 0 0 1-12 12h-12v56a12 12 0 0 1-24 0v-56H92v56a12 12 0 0 1-24 0V100H56a12 12 0 0 1 0-24h36V64a12 12 0 0 1 24 0v12h48V64a12 12 0 0 1 24 0v36h12a12 12 0 0 1 12 12Z" />
      </g>
    </svg>
  );
}

export function JaipurMap(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 800 600"
      aria-labelledby="jaipurMapTitle"
      role="img"
      {...props}
      >
      <title id="jaipurMapTitle">A stylized map of Jaipur</title>
      <path fill="hsl(var(--secondary))" d="M386 110c-80 20-135 100-146 180-10 70 20 150 70 190 60 40 140 30 190-20s60-130 40-200-84-170-154-150z" />
      <path fill="hsl(var(--primary) / 0.5)" d="M416 110c-80 20-125 100-136 180-10 70 30 150 80 190 60 40 140 30 190-20s60-130 40-200-94-170-174-150z" transform="rotate(10 400 300)" />
      <circle cx="400" cy="300" r="10" fill="hsl(var(--primary))" />
      <text x="420" y="305" fontFamily="sans-serif" fontSize="16" fill="hsl(var(--foreground))" fontWeight="bold">Jaipur</text>
    </svg>
  );
}
