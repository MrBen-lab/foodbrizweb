'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  thumbnailQuality?: 'mqdefault' | 'hqdefault' | 'sddefault' | 'maxresdefault';
}

export default function YouTubeEmbed({
  videoId,
  title,
  thumbnailQuality = 'sddefault',
}: YouTubeEmbedProps) {
  if (!videoId || videoId === 'VIDEO_ID_1' || videoId === 'VIDEO_ID_2' || videoId === 'VIDEO_ID_3' || videoId === 'VIDEO_ID_4' || videoId === 'VIDEO_ID_5' || videoId === 'VIDEO_ID_6') {
    return (
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800 flex items-center justify-center">
        <div className="text-center">
          <span className="text-4xl mb-2 block">🎬</span>
          <p className="text-slate-400 text-sm">Video coming soon</p>
        </div>
      </div>
    );
  }
  const [isLoaded, setIsLoaded] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/${thumbnailQuality}.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`;

  return (
    <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-lg group">
      {!isLoaded ? (
        <button
          onClick={() => setIsLoaded(true)}
          className="absolute inset-0 cursor-pointer"
          aria-label={`Play video: ${title}`}
        >
          <img
            src={thumbnailUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 lg:w-20 lg:h-20 bg-red-600 rounded-full flex items-center justify-center shadow-2xl shadow-red-500/40 group-hover:bg-red-500 transition-colors"
            >
              <svg className="w-6 h-6 lg:w-8 lg:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 bg-gradient-to-t from-black/80 to-transparent">
            <h3 className="text-white font-bold text-sm lg:text-lg line-clamp-2">{title}</h3>
          </div>
        </button>
      ) : (
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      )}
    </div>
  );
}