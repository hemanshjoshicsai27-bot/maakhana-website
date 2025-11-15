import type { SVGProps } from 'react';
import Image from 'next/image';

export function MaakhanaLogo(props: SVGProps<SVGSVGElement> & { width?: number; height?: number }) {
  return (
    <Image
      src="https://storage.googleapis.com/aifirebase-7d079.appspot.com/images%2Fmaakhana-logo.png"
      alt="Maakhana Logo"
      width={props.width || 120}
      height={props.height || 40}
      className={props.className}
      priority
    />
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
