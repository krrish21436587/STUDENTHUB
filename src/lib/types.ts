export type User = {
  id: string;
  username: string;
  avatarUrl: string;
};

export type Community = {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  members: number;
  imageHint: string;
};

export type Post = {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  imageHint?: string;
  createdAt: string;
  votes: number;
  commentsCount: number;
  awards: number;
  flair?: string;
  author: User;
  community: Community;
};
