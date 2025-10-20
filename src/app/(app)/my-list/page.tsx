import { MovieCard } from '@/components/movie-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { myListMovies, myListShows } from '@/lib/data';

export default function MyListPage() {
  return (
    <div className="flex flex-col">
      <header className="px-4 pt-6">
        <h1 className="text-3xl font-bold font-headline">My List</h1>
      </header>
      <div className="p-4">
        <Tabs defaultValue="shows" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-12">
            <TabsTrigger value="movies" className="text-base h-10">Movies</TabsTrigger>
            <TabsTrigger value="shows" className="text-base h-10">Shows</TabsTrigger>
          </TabsList>
          <TabsContent value="movies" className="mt-6">
            <div className="grid grid-cols-2 gap-x-4 gap-y-8">
              {myListMovies.map((movie) => (
                <MovieCard key={movie.id} item={movie} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="shows" className="mt-6">
            <div className="grid grid-cols-2 gap-x-4 gap-y-8">
              {myListShows.map((show) => (
                <MovieCard key={show.id} item={show} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
