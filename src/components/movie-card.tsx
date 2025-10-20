import { placeholderImages } from '@/lib/placeholder-images';
import type { Movie } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

interface MovieCardProps {
  item: Movie;
  className?: string;
  aspectRatio?: 'portrait' | 'square';
  width?: number;
  height?: number;
  cardClassName?: string;
}

export function MovieCard({ item, className, aspectRatio = 'portrait', cardClassName }: MovieCardProps) {
  const poster = placeholderImages.find((img) => img.id === item.posterId);

  return (
    <Link href={`/movie/${item.id}`} className={cn('space-y-2', className)}>
      <div className={cn("overflow-hidden rounded-md", cardClassName)}>
        <div className="overflow-hidden rounded-md shadow-lg transition-transform duration-300 hover:scale-105">
          <Image
            src={poster?.imageUrl || `https://picsum.photos/seed/${item.id}/400/600`}
            alt={item.title}
            width={400}
            height={600}
            data-ai-hint={poster?.imageHint || 'movie poster'}
            className={cn(
              'h-auto w-auto object-cover transition-all hover:scale-105',
              aspectRatio === 'portrait' ? 'aspect-[2/3]' : 'aspect-square'
            )}
          />
        </div>
      </div>
      <div className="space-y-1 text-sm px-1">
        <h3 className="font-medium leading-none truncate">{item.title}</h3>
        <p className="text-xs text-muted-foreground">{item.genre}</p>
      </div>
    </Link>
  );
}
