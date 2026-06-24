'use client';

import { motion } from 'framer-motion';
import YouTubeEmbed from './YouTubeEmbed';
import { StoryPost } from '@/app/lib/story-data';

interface StoryCardProps {
  post: StoryPost;
  index: number;
  featured?: boolean;
}

export default function StoryCard({ post, index, featured = false }: StoryCardProps) {
  if (!post) return null;

  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="lg:col-span-2 lg:row-span-2"
      >
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-500">
          <YouTubeEmbed videoId={post.videoId} title={post.title} thumbnailQuality="sddefault" />
          <div className="p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-brand-100 text-brand-700 text-xs font-bold uppercase rounded-full">
                {post.category.replace('-', ' ')}
              </span>
              <span className="text-xs text-slate-400">{post.publishedAt}</span>
              <span className="text-xs text-slate-400">• {post.readTime}</span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3 leading-tight">
              {post.title}
            </h2>
            <p className="text-slate-500 leading-relaxed mb-4 line-clamp-3">
              {post.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {post.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
              {post.views && (
                <span className="text-sm text-slate-500 font-medium">{post.views} views</span>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        <YouTubeEmbed videoId={post.videoId} title={post.title} />
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded-full">
              {post.category.replace('-', ' ')}
            </span>
            <span className="text-[10px] text-slate-400">{post.readTime}</span>
          </div>
          <h3 className="font-bold text-slate-900 mb-2 line-clamp-2 leading-snug">
            {post.title}
          </h3>
          <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between pt-3 border-t border-slate-50">
            <span className="text-xs text-slate-400">{post.publishedAt}</span>
            {post.views && (
              <span className="text-xs text-slate-500 font-medium">{post.views} views</span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}