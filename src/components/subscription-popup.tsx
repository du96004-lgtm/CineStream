'use client';

import { useState, useEffect } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Button } from './ui/button';
import { Rocket } from 'lucide-react';

export default function SubscriptionPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSubscribed = localStorage.getItem('subscribed');
      if (!hasSubscribed) {
        setIsOpen(true);
      }
    }, 5000); // Show popup after 5 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleSubscribe = () => {
    localStorage.setItem('subscribed', 'true');
    setIsOpen(false);
    // Here you would typically handle the subscription logic, e.g., API call
  };

  const handleClose = () => {
    setIsOpen(false);
  }

  if (!isOpen) {
    return null;
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent className="bg-card border-border">
        <AlertDialogHeader>
          <div className="flex justify-center mb-4">
            <Rocket className="h-12 w-12 text-primary" />
          </div>
          <AlertDialogTitle className="text-center text-2xl font-bold">
            Stay in the Loop!
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-muted-foreground pt-2">
            Subscribe to our newsletter to get the latest movie and show updates delivered straight to your inbox.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <Input type="email" placeholder="Enter your email" className="h-12 bg-input text-base" />
          <Button onClick={handleSubscribe} className="h-12 text-lg w-full">Subscribe</Button>
        </div>
        <AlertDialogFooter className='sm:justify-center'>
            <Button variant="link" onClick={handleClose} className="text-muted-foreground">No, thanks</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
