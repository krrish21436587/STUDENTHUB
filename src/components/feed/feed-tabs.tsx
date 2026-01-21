import { PostCard } from '@/components/post-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DUMMY_POSTS } from '@/lib/placeholder-data';
import { Flame, Rocket, BarChart } from 'lucide-react';

export function FeedTabs() {
  return (
    <Tabs defaultValue="trending" className="w-full">
      <TabsList className="mb-4 grid w-full grid-cols-3 bg-card">
        <TabsTrigger value="trending"><Rocket className="mr-2 h-4 w-4" /> Trending</TabsTrigger>
        <TabsTrigger value="new"><Flame className="mr-2 h-4 w-4" /> New</TabsTrigger>
        <TabsTrigger value="top"><BarChart className="mr-2 h-4 w-4" /> Top</TabsTrigger>
      </TabsList>
      <TabsContent value="trending">
        <div className="space-y-4">
          {DUMMY_POSTS.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </TabsContent>
      <TabsContent value="new">
        <div className="space-y-4">
          {[...DUMMY_POSTS].reverse().map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </TabsContent>
      <TabsContent value="top">
        <div className="space-y-4">
          {[...DUMMY_POSTS].sort((a,b) => b.votes - a.votes).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
