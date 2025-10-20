'use client';

import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { useAuth } from '@/firebase';
import { useRouter, usePathname } from 'next/navigation';

export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  useEffect(() => {
    if (loading) {
      return;
    }
    
    const isPublicPath = ['/login', '/signup', '/'].includes(pathname);

    if (user) {
      // If user is logged in and on a public path, redirect to home
      if (isPublicPath) {
        router.push('/home');
      }
    } else {
      // If user is not logged in and not on a public path, redirect to login
      if (!isPublicPath) {
        router.push('/login');
      }
    }
  }, [user, loading, router, pathname]);

  return { user, loading };
}
