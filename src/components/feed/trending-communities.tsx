import { DUMMY_COMMUNITIES } from '@/lib/placeholder-data';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/button';

export function TrendingCommunities() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="p-4">
        <h3 className="text-lg font-semibold">Trending Communities</h3>
      </div>
      <div className="border-t">
        <ul className="divide-y divide-border">
          {DUMMY_COMMUNITIES.map((community, index) => (
            <li key={community.id} className="flex items-center gap-3 p-4">
              <Image src={community.imageUrl} alt={community.name} width={32} height={32} className="rounded-full" data-ai-hint={community.imageHint} />
              <div className="flex-1">
                <Link href={`/g/${community.slug}`} className="font-semibold hover:underline">g/{community.name}</Link>
                <p className="text-sm text-muted-foreground">{community.members.toLocaleString()} members</p>
              </div>
              <Button size="sm" variant="outline">Join</Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
