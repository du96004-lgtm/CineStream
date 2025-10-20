import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { recentSearches, searchCategories } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { Search } from 'lucide-react';
import Image from 'next/image';

export default function SearchPage() {
  return (
    <div className="flex flex-col gap-8 p-4 pt-6 pb-8">
      <header>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for movies, shows, actors..."
            className="h-12 w-full rounded-full bg-secondary pl-10 text-base"
          />
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold font-headline">Recent Searches</h2>
        <div className="flex flex-wrap gap-2">
          {recentSearches.map((term) => (
            <Badge key={term} variant="secondary" className="px-3 py-1 text-sm">
              {term}
            </Badge>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold font-headline">Browse by Category</h2>
        <div className="grid grid-cols-2 gap-4">
          {searchCategories.map((category) => {
            const image = placeholderImages.find((img) => img.id === category.imageId);
            return (
              <Card key={category.id} className="overflow-hidden relative aspect-video">
                <CardContent className="p-0">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={category.title}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2">
                    <h3 className="text-white font-semibold text-center">{category.title}</h3>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
