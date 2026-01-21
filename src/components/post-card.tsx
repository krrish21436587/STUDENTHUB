import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowUp, ArrowDown, MessageSquare, Share, Award } from "lucide-react";
import type { Post } from "@/lib/types";
import Image from "next/image";
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
        <div className="flex">
            <div className="hidden sm:flex flex-col items-center p-2 bg-muted/50">
                <Button variant="ghost" size="icon" aria-label="Respect post">
                    <ArrowUp className="h-5 w-5 hover:text-primary" />
                </Button>
                <span className="text-sm font-bold">{post.votes}</span>
                <Button variant="ghost" size="icon" aria-label="Ignore post">
                    <ArrowDown className="h-5 w-5 hover:text-destructive" />
                </Button>
            </div>
            <div className="flex-1">
                <CardHeader className="p-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Link href={`/g/${post.community.slug}`} className="flex items-center gap-2 hover:underline">
                            <Avatar className="h-6 w-6">
                                <AvatarImage src={post.community.imageUrl} alt={post.community.name} data-ai-hint={post.community.imageHint}/>
                                <AvatarFallback>{post.community.name.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <span className="font-semibold text-foreground">g/{post.community.slug}</span>
                        </Link>
                        <span className="text-xs">•</span>
                        <span>Posted by <Link href={`/u/${post.author.username}`} className="hover:underline">u/{post.author.username}</Link></span>
                        <span className="text-xs">•</span>
                        <span>{post.createdAt}</span>
                    </div>
                    <h2 className="text-xl font-bold leading-tight mt-2">{post.title}</h2>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                    {post.imageUrl && (
                        <div className="relative mb-4 max-h-[450px] w-full overflow-hidden rounded-md border">
                            <Image src={post.imageUrl} alt={post.title} width={600} height={400} className="w-full h-auto object-contain" data-ai-hint={post.imageHint} />
                        </div>
                    )}
                    <p className="text-foreground/90 max-h-[100px] overflow-hidden mask-image-bottom">{post.content}</p>
                    {post.flair && <Badge variant="secondary" className="mt-4">{post.flair}</Badge>}
                </CardContent>
                <CardFooter className="gap-2 p-4 pt-0">
                    <div className="flex sm:hidden items-center p-1 rounded-full bg-muted/50">
                        <Button variant="ghost" size="sm" aria-label="Respect post" className="rounded-full">
                            <ArrowUp className="h-4 w-4" />
                        </Button>
                        <span className="text-xs font-bold px-1">{post.votes}</span>
                        <Button variant="ghost" size="sm" aria-label="Ignore post" className="rounded-full">
                            <ArrowDown className="h-4 w-4" />
                        </Button>
                    </div>
                    <Button variant="ghost" size="sm">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        {post.commentsCount} Comments
                    </Button>
                    <Button variant="ghost" size="sm">
                        <Share className="mr-2 h-4 w-4" />
                        Share
                    </Button>
                    {post.awards > 0 && (
                        <Button variant="ghost" size="sm">
                            <Award className="mr-2 h-4 w-4 text-yellow-500" />
                            {post.awards} Awards
                        </Button>
                    )}
                </CardFooter>
            </div>
        </div>
    </Card>
  );
}
