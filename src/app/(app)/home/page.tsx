import { MovieCard } from '@/components/movie-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { allContent, popularMovies, topTvShows, trendingNow } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { Heart, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

function HeroCarousel() {
  const heroContent = allContent.slice(0, 3);
  return (
    <div className="flex space-x-4 overflow-x-auto px-4 pb-4 scrollbar-hide">
      {heroContent.map((item) => {
        const poster = placeholderImages.find((img) => img.id === item.posterId);
        return (
          <Link href={`/movie/${item.id}`} key={item.id} className="relative w-72 h-40 flex-shrink-0 rounded-lg overflow-hidden">
            {poster && (
              <Image
                src={poster.imageUrl}
                alt={item.title}
                fill
                className="object-cover"
                data-ai-hint={poster.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-4">
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.genre}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}


export default function HomePage() {
  return (
    <div className="flex flex-col gap-8 pb-8">
      <header className="px-4 pt-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">hi-fi CineStream</h1>
          <Button variant="ghost" size="icon">
            <Heart className="h-6 w-6" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for movies, shows..."
            className="h-12 w-full rounded-full bg-secondary pl-10 text-base border-0"
          />
        </div>
      </header>

      <main className="flex flex-col gap-8">
        <HeroCarousel />
        <section className="space-y-4">
          <h2 className="px-4 text-xl font-bold">Trending Now</h2>
          <div className="flex space-x-4 overflow-x-auto px-4 pb-4 scrollbar-hide">
            {trendingNow.map((item) => (
              <div key={item.id} className="w-32 flex-shrink-0 md:w-36">
                <MovieCard item={item} aspectRatio="portrait" cardClassName="bg-card p-2" />
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="px-4 text-xl font-bold">Popular Movies</h2>
          <div className="flex space-x-4 overflow-x-auto px-4 pb-4 scrollbar-hide">
            {popularMovies.map((item) => (
              <div key={item.id} className="w-32 flex-shrink-0 md:w-36">
                <MovieCard item={item} aspectRatio="portrait" cardClassName="bg-accent p-2" />
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="px-4 text-xl font-bold">Top TV Shows</h2>
          <div className="flex space-x-4 overflow-x-auto px-4 pb-4 scrollbar-hide">
            {topTvShows.map((item) => (
              <div key={item.id} className="w-32 flex-shrink-0 md:w-36">
                <MovieCard item={item} aspectRatio="portrait" cardClassName="bg-card p-2" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
