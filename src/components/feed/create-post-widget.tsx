import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageIcon, Link as LinkIcon } from "lucide-react";

export function CreatePostWidget() {
  return (
    <div className="mb-6 flex items-center gap-3 rounded-lg border bg-card p-3 text-card-foreground shadow-sm">
      <Avatar>
        <AvatarImage src="https://picsum.photos/seed/user-widget/40/40" alt="User" />
        <AvatarFallback>U</AvatarFallback>
      </Avatar>
      <Input placeholder="Create Post" className="flex-1 bg-muted focus-visible:ring-primary" />
      <Button variant="ghost" size="icon" aria-label="Add image">
        <ImageIcon className="h-5 w-5" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Add link">
        <LinkIcon className="h-5 w-5" />
      </Button>
    </div>
  );
}
