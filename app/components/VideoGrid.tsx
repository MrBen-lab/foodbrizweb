'use client';

import { useState, useMemo } from 'react';
import { storyPosts } from '@/app/lib/story-data';
import StoryCard from './StoryCard';
import StoryFilter from './StoryFilter';

export default function VideoGrid() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'all') return storyPosts;
    return storyPosts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const featuredPost = activeCategory === 'all' ? filteredPosts.find((p) => p.featured) : null;
  const regularPosts = featuredPost 
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : filteredPosts;

  return (
    <section id="latest" className="py-12 lg:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

        <div className="mt-8 mb-6">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-900">{filteredPosts.length}</span> stories
          </p>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-6">
            {featuredPost && (
              <StoryCard post={featuredPost} index={0} featured />
            )}
            {regularPosts.map((post, index) => (
              <StoryCard key={post.id} post={post} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🎬</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No stories yet</h3>
            <p className="text-slate-500">Check back soon for new content!</p>
          </div>
        )}
      </div>
    </section>
  );
}