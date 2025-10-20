'use client';

import { useUser } from '@/firebase/auth/use-user';
import { cn } from '@/lib/utils';
import { Home, Search, Bookmark, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/home', icon: Home, label: 'Home' },
  { href: '/search', icon: Search, label: 'Search' },
  { href: '/my-list', icon: Bookmark, label: 'My List' },
  { href: '/profile', icon: UserIcon, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { user } = useUser();

  if (!user) {
    return null;
  }

  return (
    <nav className="sticky bottom-0 left-0 right-0 border-t bg-background/80 backdrop-blur-lg">
      <div className="flex h-16 justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 p-2 text-muted-foreground transition-colors duration-200',
                isActive && 'text-primary'
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
