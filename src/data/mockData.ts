export type HighlightSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  ctaLabel: string;
  accent: string;
};

export type TagBadge = {
  id: string;
  label: string;
  color: string;
};

export type PostTag = TagBadge;

export type SpotlightPost = {
  id: string;
  author: {
    avatar: string;
    handle: string;
    followers: string;
  };
  imageUrl: string;
  stats: {
    likes: string;
    comments: string;
    growth: string;
  };
  summary: string;
  timestamp: string;
  tags: PostTag[];
};

export type ProfileMetric = {
  id: string;
  label: string;
  delta: number;
  tone: 'positive' | 'negative' | 'neutral';
};

export type CreatorProfile = {
  id: string;
  avatar: string;
  name: string;
  title: string;
  categories: TagBadge[];
  followers: string;
  metrics: ProfileMetric[];
  gallery: string[];
};

export const highlightSlides: HighlightSlide[] = [
  {
    id: 'momentum',
    eyebrow: 'Momentum',
    title: 'Skincare Sunday picked up 3.2k new saves',
    description:
      'Re-share while the conversation is warm to convert curious viewers into loyal subscribers.',
    metric: '+18% interaction rate',
    ctaLabel: 'Open performance',
    accent: '#7c6cff'
  },
  {
    id: 'audience',
    eyebrow: 'Audience',
    title: 'Mini-influencers are driving new product trials',
    description:
      'Collaborate with niche creators to keep recommendations authentic and trustworthy.',
    metric: '+2.1k mentions this week',
    ctaLabel: 'Explore creators',
    accent: '#4dd0c8'
  },
  {
    id: 'retention',
    eyebrow: 'Retention',
    title: 'Story replies doubled after the cleanser tutorial',
    description:
      'Pin the tutorial to highlights and drop a reminder CTA for late-night scrollers.',
    metric: '+54% story taps forward',
    ctaLabel: 'See playbook',
    accent: '#ff9b73'
  }
];

export const spotlightPost: SpotlightPost = {
  id: 'post-1',
  author: {
    avatar:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=facearea&w=160&h=160&q=70',
    handle: 'sophia_kim12',
    followers: '15.4K followers'
  },
  imageUrl:
    'https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=930',
  stats: {
    likes: '20.1k',
    comments: '234',
    growth: '+24%'
  },
  summary:
    'Elevate your skincare routine to the next level! ✨🌿 Don’t forget to share this with a friend who needs to try it out!',
  timestamp: 'March 15, 2025 at 2:30 PM',
  tags: [
    { id: 'skincare', label: 'Skincare', color: '#7c6cff' },
    { id: 'lotion', label: 'Lotion', color: '#ff9b73' }
  ]
};

export const featuredProfile: CreatorProfile = {
  id: 'creator-1',
  avatar:
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=160&h=160&q=70',
  name: 'glowwithsana',
  title: 'Sana Ahmed',
  categories: [
    { id: 'profile-skincare', label: 'Skincare', color: '#7c6cff' },
    { id: 'profile-mini', label: 'Mini-influencer', color: '#4dd0c8' }
  ],
  followers: '12.3K followers',
  metrics: [
    { id: 'growth', label: '+3.5% in last 7 days', delta: 3.5, tone: 'positive' },
    { id: 'dropoff', label: '-3.5% in last 7 days', delta: -2.0, tone: 'negative' }
  ],
  gallery: [
    'https://images.unsplash.com/photo-1603217039863-aa0c865404f7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5mbHVlbmNlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400',
    'https://images.unsplash.com/photo-1626455530771-c69b7fb3ca40?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGluZmx1ZW5jZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=400',
    'https://images.unsplash.com/photo-1682695795798-1b31ea040caf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGluZmx1ZW5jZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=400',
    'https://images.unsplash.com/photo-1609103254482-dc7beedc47bf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGluZmx1ZW5jZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=400',
    'https://images.unsplash.com/photo-1603217039863-aa0c865404f7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5mbHVlbmNlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400',
    'https://images.unsplash.com/photo-1626455530771-c69b7fb3ca40?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGluZmx1ZW5jZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=400',
    'https://images.unsplash.com/photo-1682695795798-1b31ea040caf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGluZmx1ZW5jZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=400',
    'https://images.unsplash.com/photo-1609103254482-dc7beedc47bf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fGluZmx1ZW5jZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=400'
  ]
};
