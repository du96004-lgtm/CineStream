import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import BottomNav from '@/components/bottom-nav';

export const metadata: Metadata = {
  title: 'CineStream',
  description: 'Stream your favorite movies and shows anytime, anywhere.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <main className="relative mx-auto flex h-dvh max-w-sm flex-col overflow-hidden bg-background shadow-2xl">
          <div className="flex-1 overflow-y-auto">{children}</div>
          <BottomNav />
        </main>
        <Toaster />
      </body>
    </html>
  );
}
