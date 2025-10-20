import type { Movie } from '@/lib/types';
import { MovieCard } from './movie-card';

interface MovieCarouselProps {
  title: string;
  items: Movie[];
}

export default function MovieCarousel({ title, items }: MovieCarouselProps) {
  return (
    <section className="space-y-4">
      <h2 className="px-4 text-xl font-bold">{title}</h2>
      <div className="relative">
        <div className="flex space-x-4 overflow-x-auto px-4 pb-4 scrollbar-hide">
          {items.map((item) => (
            <div key={item.id} className="w-32 flex-shrink-0 md:w-36">
              <MovieCard item={item} cardClassName='bg-card p-2' />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// A simple utility to hide scrollbars, add to a global css or keep here if not widely used.
const scrollbarHide = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

// Injecting the style into the head. For a real app, this should be in a CSS file.
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = scrollbarHide;
  document.head.appendChild(style);
}
