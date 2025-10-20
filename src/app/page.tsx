import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function WelcomePage() {
  const welcomeImage = placeholderImages.find((img) => img.id === 'welcome-illustration');

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        {welcomeImage && (
          <Image
            src={welcomeImage.imageUrl}
            alt={welcomeImage.description}
            width={400}
            height={400}
            data-ai-hint={welcomeImage.imageHint}
            className="max-w-full h-auto rounded-lg"
          />
        )}
      </div>
      <div className="px-8 pb-12 text-center">
        <h1 className="text-4xl font-bold font-headline">Welcome to hi-fi CineStream</h1>
        <p className="mt-2 text-muted-foreground">
          Stream your favorite movies and shows anytime, anywhere.
        </p>
        <div className="mt-8 flex flex-col gap-4">
          <Button asChild size="lg" className="w-full text-lg h-12">
            <Link href="/home">Sign In</Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full text-lg h-12">
            <Link href="/home">Create Account</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
