'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/firebase';
import { userProfile } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { ChevronRight, Bell, Lock, Globe, HelpCircle, Info } from 'lucide-react';
import { useRouter } from 'next/navigation';

const ProfileItem = ({
  icon: Icon,
  label,
  value,
  hasChevron,
  isToggle,
}: {
  icon: React.ElementType;
  label: string;
  value?: string;
  hasChevron?: boolean;
  isToggle?: boolean;
}) => (
  <div className="flex items-center py-3">
    <Icon className="h-5 w-5 text-muted-foreground mr-4" />
    <div className="flex-1">
      <p className="text-sm font-medium">{label}</p>
      {value && <p className="text-xs text-muted-foreground">{value}</p>}
    </div>
    {hasChevron && <ChevronRight className="h-5 w-5 text-muted-foreground" />}
    {isToggle && <Switch />}
  </div>
);

export default function ProfilePage() {
  const avatar = placeholderImages.find((img) => img.id === userProfile.avatarId);
  const auth = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
      router.push('/login');
    }
  };

  return (
    <div className="flex flex-col">
      <header className="flex flex-col items-center gap-4 p-6 bg-secondary/20">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={avatar?.imageUrl} alt={userProfile.name} data-ai-hint={avatar?.imageHint} />
          <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="text-center">
          <h1 className="text-2xl font-bold">{userProfile.name}</h1>
          <Badge className="mt-1">{userProfile.status}</Badge>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          <section>
            <h2 className="text-xs uppercase text-muted-foreground font-bold tracking-wider px-2">Account</h2>
            <div className="divide-y divide-border rounded-lg bg-secondary/20 p-2">
              <ProfileItem icon={() => <p className='text-muted-foreground text-sm font-medium w-5 text-center'>@</p>} label="Email" value={userProfile.email} />
              <ProfileItem icon={() => <p className='text-muted-foreground text-sm font-medium w-5 text-center'>#</p>} label="Phone" value={userProfile.phone} />
              <ProfileItem icon={Lock} label="Change Password" hasChevron />
            </div>
          </section>

          <section>
            <h2 className="text-xs uppercase text-muted-foreground font-bold tracking-wider px-2">Subscription</h2>
            <div className="divide-y divide-border rounded-lg bg-secondary/20 p-2">
              <ProfileItem icon={() => <p className='text-muted-foreground text-sm font-medium w-5 text-center'>+</p>} label="Plan" value={userProfile.plan} hasChevron/>
              <ProfileItem icon={() => <p className='text-muted-foreground text-sm font-medium w-5 text-center'>$</p>} label="Payment Method" value={userProfile.paymentMethod} hasChevron/>
              <ProfileItem icon={() => <p className='text-muted-foreground text-sm font-medium w-5 text-center'>H</p>} label="Billing History" hasChevron />
            </div>
          </section>

          <section>
            <h2 className="text-xs uppercase text-muted-foreground font-bold tracking-wider px-2">Settings</h2>
            <div className="divide-y divide-border rounded-lg bg-secondary/20 p-2">
              <ProfileItem icon={Bell} label="Notifications" isToggle />
              <ProfileItem icon={Lock} label="Parental Controls" hasChevron />
              <ProfileItem icon={Globe} label="App Language" value="English" hasChevron />
              <ProfileItem icon={HelpCircle} label="Help & Support" hasChevron />
              <ProfileItem icon={Info} label="About" hasChevron />
            </div>
          </section>
        </div>

        <Button variant="outline" className="w-full mt-8" onClick={handleSignOut}>
          Sign Out
        </Button>
      </div>
    </div>
  );
}
