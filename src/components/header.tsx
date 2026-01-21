import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { UserNav } from '@/components/user-nav';
import { Search, PenSquare } from 'lucide-react';
import { CampusConnectLogo } from '@/components/icons';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <CampusConnectLogo className="h-6 w-6 text-primary" />
          <span className="hidden font-bold sm:inline-block">CampusConnect</span>
        </Link>
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search communities..." className="w-full max-w-sm rounded-full pl-9 bg-background focus-visible:ring-primary" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className='hidden sm:flex'>
            <PenSquare className="mr-2 h-4 w-4" />
            Create
          </Button>
          <ThemeToggle />
          <UserNav />
        </div>
      </div>
    </header>
  );
}
