import type { User, Community, Post } from './types';
import { PlaceHolderImages } from './placeholder-images';

const communityImages = PlaceHolderImages.filter(img => img.id.startsWith('community-'));
const postImages = PlaceHolderImages.filter(img => img.id.startsWith('post-'));

export const DUMMY_USERS: User[] = [
  { id: 'user-1', username: 'codeWizard', avatarUrl: 'https://picsum.photos/seed/user1/40/40' },
  { id: 'user-2', username: 'designDiva', avatarUrl: 'https://picsum.photos/seed/user2/40/40' },
  { id: 'user-3', username: 'studyBuddy', avatarUrl: 'https://picsum.photos/seed/user3/40/40' },
];

export const DUMMY_COMMUNITIES: Community[] = [
  { id: 'comm-1', name: 'memes', slug: 'memes', imageUrl: communityImages.find(i => i.id === 'community-memes')?.imageUrl || 'https://picsum.photos/seed/comm1/32/32', members: 12500, imageHint: 'funny abstract' },
  { id: 'comm-2', name: 'compsci', slug: 'compsci', imageUrl: communityImages.find(i => i.id === 'community-compsci')?.imageUrl || 'https://picsum.photos/seed/comm2/32/32', members: 8700, imageHint: 'code screen' },
  { id: 'comm-3', name: 'askcampus', slug: 'askcampus', imageUrl: communityImages.find(i => i.id === 'community-askcampus')?.imageUrl || 'https://picsum.photos/seed/comm3/32/32', members: 23400, imageHint: 'question mark' },
  { id: 'comm-4', name: 'art', slug: 'art', imageUrl: communityImages.find(i => i.id === 'community-art')?.imageUrl || 'https://picsum.photos/seed/comm4/32/32', members: 5600, imageHint: 'paint brush' },
  { id: 'comm-5', name: 'sports', slug: 'sports', imageUrl: communityImages.find(i => i.id === 'community-sports')?.imageUrl || 'https://picsum.photos/seed/comm5/32/32', members: 9100, imageHint: 'basketball court' },
];

export const DUMMY_POSTS: Post[] = [
  {
    id: 'post-1',
    title: 'How I felt after my data structures exam',
    content: 'This is literally me. I spent the whole night studying just to forget everything when I saw the first question. The professor was probably laughing while making this exam. Send help and coffee.',
    imageUrl: postImages.find(i => i.id === 'post-exam-meme')?.imageUrl,
    imageHint: 'funny cat',
    createdAt: '4h ago',
    votes: 2400,
    commentsCount: 128,
    awards: 3,
    flair: 'Meme',
    author: DUMMY_USERS[0],
    community: DUMMY_COMMUNITIES[1],
  },
  {
    id: 'post-2',
    title: 'What are the best study spots on campus with good wifi?',
    content: 'The library is always so packed and I can never find an outlet. Looking for some hidden gems! Any recommendations are appreciated. Preferably somewhere quiet with coffee nearby.',
    createdAt: '1d ago',
    votes: 75,
    commentsCount: 42,
    awards: 0,
    flair: 'Discussion',
    author: DUMMY_USERS[2],
    community: DUMMY_COMMUNITIES[2],
  },
  {
    id: 'post-3',
    title: 'A little something I painted this weekend',
    content: 'Just wanted to share my latest piece. It\'s an oil on canvas, inspired by the campus lake at sunset. Let me know what you think!',
    imageUrl: postImages.find(i => i.id === 'post-painting')?.imageUrl,
    imageHint: 'abstract painting',
    createdAt: '2h ago',
    votes: 897,
    commentsCount: 56,
    awards: 1,
    author: DUMMY_USERS[1],
    community: DUMMY_COMMUNITIES[3],
  },
  {
    id: 'post-4',
    title: 'That feeling when your code finally compiles without errors',
    content: 'After 6 hours of debugging a missing semicolon... pure bliss.',
    imageUrl: postImages.find(i => i.id === 'post-code-compile')?.imageUrl,
    imageHint: 'happy programmer',
    createdAt: '8h ago',
    votes: 1500,
    commentsCount: 99,
    awards: 2,
    flair: 'OC',
    author: DUMMY_USERS[0],
    community: DUMMY_COMMUNITIES[0],
  },
];
