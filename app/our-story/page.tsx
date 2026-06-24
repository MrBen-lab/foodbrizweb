import { Header } from '@/app/components';
import StoryHero from '@/app/components/StoryHero';
import VideoGrid from '@/app/components/VideoGrid';
import SubscribeCTA from '@/app/components/SubscribeCTA';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Story | FoodBriz — Behind the Scenes',
  description:
    'Watch how we make authentic pickles, source ingredients, market on streets, and empower local entrepreneurs. Real stories, real kitchens, real hustle. Subscribe for weekly content.',
  keywords: [
    'FoodBriz stories',
    'behind the scenes',
    'food business vlog',
    'pickle making',
    'local business partners',
    'food entrepreneurship',
    'street marketing',
    'indian food startup',
  ],
  openGraph: {
    title: 'Our Story | FoodBriz — Real Kitchens, Real Hustle',
    description:
      'Watch authentic behind-the-scenes content from our kitchens, farms, and streets. Subscribe for weekly stories.',
    type: 'website',
    images: [
      {
        url: '/og-our-story.jpg',
        width: 1200,
        height: 630,
        alt: 'FoodBriz Our Story - Behind the Scenes',
      },
    ],
  },
};

export default function OurStoryPage() {
  return (
    <>
      <Header />
      <main className="pt-16 lg:pt-20">
        <StoryHero />
        <VideoGrid />
        <SubscribeCTA />
      </main>
    </>
  );
}