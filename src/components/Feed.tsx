import React from 'react';
import { useSocial } from '../context/SocialContext';
import { PostCard } from './PostCard';
import { PostComposer } from './PostComposer';
import { Post, FeedFilter } from '../types/social';
import { Search, Sparkles, Filter, X, Flame, Image as ImageIcon, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Feed: React.FC = () => {
  const {
    posts,
    feedFilter,
    setFeedFilter,
    searchQuery,
    setSearchQuery,
  } = useSocial();

  const filterTabs: { id: FeedFilter; label: string; icon: React.FC<any> }[] = [
    { id: 'all', label: 'For You', icon: Sparkles },
    { id: 'following', label: 'Following', icon: Users },
    { id: 'trending', label: 'Trending', icon: Flame },
    { id: 'media', label: 'Media Only', icon: ImageIcon },
  ];

  // Apply filters and search query
  const filteredPosts = posts.filter((post) => {
    // 1. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchContent = post.content.toLowerCase().includes(q);
      const matchUser =
        post.user.name.toLowerCase().includes(q) || post.user.handle.toLowerCase().includes(q);
      const matchHashtags = post.hashtags.some((tag) => tag.toLowerCase().includes(q.replace('#', '')));
      if (!matchContent && !matchUser && !matchHashtags) return false;
    }

    // 2. Tab Filter
    if (feedFilter === 'following') {
      return post.user.isFollowing || post.userId === 'user_me';
    }
    if (feedFilter === 'trending') {
      return post.likesCount > 200 || post.commentsCount > 15;
    }
    if (feedFilter === 'media') {
      return post.mediaType !== 'none';
    }

    return true;
  });

  return (
    <div className="flex flex-col gap-4 max-w-2xl w-full mx-auto">
      {/* Feed Navigation Filter Bar */}
      <div className="sticky top-0 lg:top-0 z-20 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/80 -mx-4 px-4 py-2">
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = feedFilter === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setFeedFilter(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search Query Bar */}
        {searchQuery && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs"
          >
            <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-300">
              <Search className="w-3.5 h-3.5 text-indigo-500" />
              <span>
                Filtering feed for: <strong className="text-indigo-600 dark:text-indigo-400">"{searchQuery}"</strong>
              </span>
            </div>
            <button
              onClick={() => setSearchQuery('')}
              className="flex items-center gap-1 text-zinc-400 hover:text-rose-500 text-[11px] font-semibold"
            >
              <span>Clear Filter</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Post Composer Box at top of Feed */}
      <PostComposer />

      {/* Posts Stream */}
      <div className="flex flex-col gap-4 min-h-[400px]">
        {filteredPosts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center my-4"
          >
            <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-500 mb-3">
              <Filter className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100 mb-1">
              No posts found
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mb-4">
              {searchQuery
                ? `No posts matched your search "${searchQuery}". Try different keywords or hashtags.`
                : 'There are no posts under this filter yet.'}
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
              >
                Reset Search Filter
              </button>
            )}
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};
