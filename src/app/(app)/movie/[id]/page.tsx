import MovieCarousel from '@/components/movie-carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { getContentById, moreLikeThis } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { Play, Plus } from 'lucide-react';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export default function MovieDetailsPage({ params }: { params: { id: string } }) {
  const movie = getContentById(params.id);

  if (!movie) {
    notFound();
  }

  const poster = placeholderImages.find((img) => img.id === movie.posterId);

  return (
    <div className="flex flex-col">
      <div className="relative h-64 w-full">
        {poster && (
          <Image
            src={poster.imageUrl}
            alt={movie.title}
            fill
            className="object-cover"
            data-ai-hint={poster.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="p-4 -mt-16 z-10">
        <h1 className="text-3xl font-bold font-headline">{movie.title}</h1>
        <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <span>{movie.year}</span>
          <Separator orientation="vertical" className="h-4" />
          <span>{movie.genre}</span>
          <Separator orientation="vertical" className="h-4" />
          <span>{movie.duration}</span>
        </div>

        <p className="mt-4 text-sm leading-relaxed">{movie.description}</p>

        <div className="mt-6 flex flex-col gap-3">
          <Button size="lg" className="h-12 w-full text-lg">
            <Play className="mr-2 h-6 w-6" /> Play
          </Button>
          <Button variant="secondary" size="lg" className="h-12 w-full text-lg">
            <Plus className="mr-2 h-6 w-6" /> Add to My List
          </Button>
        </div>
      </div>

      <div className="p-4">
        <h2 className="text-xl font-bold">Cast</h2>
        <div className="mt-4 flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {movie.cast.map((member) => {
            const avatar = placeholderImages.find((img) => img.id === member.avatarId);
            return (
              <div key={member.id} className="flex flex-col items-center gap-2 w-20 flex-shrink-0">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={avatar?.imageUrl} alt={member.name} data-ai-hint={avatar?.imageHint} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-xs text-center truncate w-full">{member.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="py-8">
        <MovieCarousel title="More Like This" items={moreLikeThis} />
      </div>
    </div>
  );
}
