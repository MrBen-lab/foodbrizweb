import { Header } from '@/app/components';
import {
  AboutHero,
  MissionVision,
  BrandStory,
  CoreValues,
  LBPSection,
  Timeline,
  StatsCounter,
} from '@/app/components';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | FoodBriz — Authentic Flavors, Empowered Entrepreneurs',
  description:
    'Discover the story behind FoodBriz. We empower local entrepreneurs to produce authentic regional pickles and ready-to-eat meals. Join our mission.',
  keywords: [
    'FoodBriz',
    'about FoodBriz',
    'local business partners',
    'food entrepreneurship',
    'homemade pickles',
    'Indian food startup',
  ],
  openGraph: {
    title: 'About FoodBriz — Building India\'s Food Network',
    description:
      'We don\'t just sell food. We build entrepreneurs. Join our network of Local Business Partners producing authentic regional flavors.',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-16 lg:pt-20">
        <AboutHero />
        <StatsCounter />
        <MissionVision />
        <BrandStory />
        <CoreValues />
        <LBPSection />
        <Timeline />
      </main>
    </>
  );
}