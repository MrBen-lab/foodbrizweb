export interface StoryPost {
  id: string;
  title: string;
  slug: string;
  category: 'making-of' | 'sourcing' | 'marketing' | 'packaging' | 'day-in-life' | 'lbp-spotlight';
  excerpt: string;
  content: string;
  videoId: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
  views?: string;
}

export const storyCategories = [
  { id: 'all', label: 'All Stories', icon: '📚' },
  { id: 'making-of', label: 'Making Of', icon: '👨‍🍳' },
  { id: 'sourcing', label: 'Sourcing', icon: '🌾' },
  { id: 'marketing', label: 'Marketing', icon: '📢' },
  { id: 'packaging', label: 'Packaging', icon: '📦' },
  { id: 'day-in-life', label: 'Day in Life', icon: '☀️' },
  { id: 'lbp-spotlight', label: 'Partner Spotlight', icon: '⭐' },
];

export const storyPosts: StoryPost[] = [
  {
    id: '1',
    title: 'How We Make Our Signature Chicken Pickle — Start to Finish',
    slug: 'chicken-pickle-making',
    category: 'making-of',
    excerpt: 'Watch how our LBP Mrs. Lakshmi from Hyderabad prepares 50 jars of our bestselling chicken pickle in her home kitchen, following our secret SOP.',
    content: 'Every jar of FoodBriz Chicken Pickle starts with fresh chicken from the local market...',
    videoId: 'VIDEO_ID_1',
    publishedAt: '2024-01-15',
    readTime: '5 min read',
    tags: ['chicken pickle', 'behind the scenes', 'LBP', 'SOP'],
    featured: true,
    views: '12.5K',
  },
  {
    id: '2',
    title: 'Street Marketing: Handing Out Samples at Gachibowli Tech Park',
    slug: 'street-marketing-gachibowli',
    category: 'marketing',
    excerpt: 'We hit the streets with 200 sample packs. Here is what happened when IT professionals tasted our lemon pickle for the first time.',
    content: 'It was 8 AM on a Tuesday. We set up a small table outside the tech park...',
    videoId: 'VIDEO_ID_2',
    publishedAt: '2024-01-20',
    readTime: '4 min read',
    tags: ['marketing', 'samples', 'customer feedback', 'hyderabad'],
    views: '8.2K',
  },
  {
    id: '3',
    title: 'Sourcing Guntur Chillies Directly from Farmers — No Middlemen',
    slug: 'sourcing-guntur-chillies',
    category: 'sourcing',
    excerpt: 'We drove 300km to Guntur to meet chilli farmers. This is how we ensure the perfect heat in every jar.',
    content: 'The Guntur Sannam chilli is the soul of our Andhra-style pickles...',
    videoId: 'VIDEO_ID_3',
    publishedAt: '2024-01-25',
    readTime: '6 min read',
    tags: ['sourcing', 'farmers', 'guntur', 'chillies', 'fair trade'],
    views: '15.1K',
  },
  {
    id: '4',
    title: 'A Day in the Life of an LBP: Meet Rajesh from Bangalore',
    slug: 'day-in-life-rajesh-bangalore',
    category: 'day-in-life',
    excerpt: '4 AM wake up, 50 jars by noon, delivery by 3 PM. Follow Rajesh through his typical day as a FoodBriz Local Business Partner.',
    content: 'Rajesh wakes up at 4 AM every day. By 4:30, he is in his kitchen...',
    videoId: 'VIDEO_ID_4',
    publishedAt: '2024-02-01',
    readTime: '7 min read',
    tags: ['LBP', 'day in life', 'bangalore', 'entrepreneurship'],
    views: '22.3K',
  },
  {
    id: '5',
    title: 'Packaging Evolution: From Plastic to Eco-Friendly Glass Jars',
    slug: 'packaging-evolution',
    category: 'packaging',
    excerpt: 'Why we switched from plastic to glass, added tamper-proof seals, and designed labels that tell our story.',
    content: 'Our first 100 orders went out in simple plastic containers...',
    videoId: 'VIDEO_ID_5',
    publishedAt: '2024-02-10',
    readTime: '4 min read',
    tags: ['packaging', 'eco-friendly', 'sustainability', 'design'],
    views: '6.8K',
  },
  {
    id: '6',
    title: 'Partner Spotlight: How Priya Went from Homemaker to Business Owner',
    slug: 'partner-spotlight-priya',
    category: 'lbp-spotlight',
    excerpt: 'Priya started with zero investment. Today she employs 3 women and ships 200 jars a month. Her journey.',
    content: 'Priya was a homemaker in Vizag. She loved cooking but never thought...',
    videoId: 'VIDEO_ID_6',
    publishedAt: '2024-02-15',
    readTime: '8 min read',
    tags: ['LBP', 'women empowerment', 'vizag', 'success story'],
    featured: true,
    views: '31.5K',
  },
];