import MovieCarousel from '@/components/movie-carousel';
import { Input } from '@/components/ui/input';
import { popularMovies, topTvShows, trendingNow } from '@/lib/data';
import { Search } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8 pb-8">
      <header className="px-4 pt-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for movies, shows..."
            className="h-12 w-full rounded-full bg-secondary pl-10 text-base"
          />
        </div>
      </header>

      <main className="flex flex-col gap-10">
        <MovieCarousel title="Trending Now" items={trendingNow} />
        <MovieCarousel title="Popular Movies" items={popularMovies} />
        <MovieCarousel title="Top TV Shows" items={topTvShows} />
      </main>
    </div>
  );
}
