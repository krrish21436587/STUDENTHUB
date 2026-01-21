import { Header } from '@/components/header';
import { CreatePostWidget } from '@/components/feed/create-post-widget';
import { FeedTabs } from '@/components/feed/feed-tabs';
import { TrendingCommunities } from '@/components/feed/trending-communities';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="container mx-auto max-w-5xl py-6 sm:py-8">
        <div className="grid grid-cols-1 gap-y-6 md:grid-cols-3 md:gap-x-8">
          <div className="md:col-span-2">
            <CreatePostWidget />
            <FeedTabs />
          </div>
          <div className="hidden space-y-6 md:block">
            <TrendingCommunities />
            <div className="sticky top-20 rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
                <h3 className="text-lg font-semibold">CampusConnect</h3>
                 <p className="mt-2 text-sm text-muted-foreground">Your new campus home. Create a post or join a community to get started.</p>
                 <div className="mt-4 flex flex-col gap-2">
                    <Button asChild><Link href="/submit">Create Post</Link></Button>
                    <Button variant="secondary" asChild><Link href="/g/create">Create Community</Link></Button>
                 </div>
                <p className="mt-6 text-center text-xs text-muted-foreground">© 2024 CampusConnect Inc.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
