import React, { useState } from 'react';
import { SocialProvider, useSocial } from './context/SocialContext';
import { Sidebar } from './components/Sidebar';
import { HeaderMobile } from './components/HeaderMobile';
import { Feed } from './components/Feed';
import { UserProfile } from './components/UserProfile';
import { TrendingWidget } from './components/TrendingWidget';
import { NotificationsView } from './components/NotificationsView';
import { ExploreView } from './components/ExploreView';
import { PostComposer } from './components/PostComposer';
import { PostCard } from './components/PostCard';
import { ToastContainer } from './components/ToastContainer';
import { Bookmark, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MainContentController: React.FC<{ onOpenComposer: () => void }> = ({ onOpenComposer }) => {
  const { activeTab, posts } = useSocial();

  const bookmarkedPosts = posts.filter((p) => p.isBookmarked);

  return (
    <main className="flex-1 min-w-0 max-w-2xl px-3 sm:px-4 py-4 min-h-screen">
      <AnimatePresence mode="wait">
        {activeTab === 'feed' && (
          <motion.div
            key="feed"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
          >
            <Feed />
          </motion.div>
        )}

        {activeTab === 'explore' && (
          <motion.div
            key="explore"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
          >
            <ExploreView />
          </motion.div>
        )}

        {activeTab === 'notifications' && (
          <motion.div
            key="notifications"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
          >
            <NotificationsView />
          </motion.div>
        )}

        {activeTab === 'bookmarks' && (
          <motion.div
            key="bookmarks"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col gap-4 max-w-2xl w-full mx-auto pb-12"
          >
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Bookmark className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-extrabold text-base text-zinc-900 dark:text-white">
                    Saved Bookmarks
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Your collection of saved articles, code snippets, and posts
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {bookmarkedPosts.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
                  You haven't bookmarked any posts yet. Click the bookmark icon on any post to save it for later!
                </div>
              ) : (
                bookmarkedPosts.map((post) => <PostCard key={post.id} post={post} />)
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
          >
            <UserProfile />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default function App() {
  const [isComposerModalOpen, setIsComposerModalOpen] = useState(false);

  return (
    <SocialProvider>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans transition-colors">
        {/* Main 3-Column Layout Frame */}
        <div className="max-w-7xl mx-auto flex min-h-screen relative">
          {/* Left Column Navigation Sidebar */}
          <Sidebar onOpenComposer={() => setIsComposerModalOpen(true)} />

          {/* Middle Main Content Stream Column */}
          <div className="flex-1 flex flex-col min-w-0">
            <HeaderMobile onOpenComposer={() => setIsComposerModalOpen(true)} />
            <MainContentController onOpenComposer={() => setIsComposerModalOpen(true)} />
          </div>

          {/* Right Column Trending & Discovery Sidebar */}
          <TrendingWidget />
        </div>

        {/* Global Floating Toast Feedback */}
        <ToastContainer />

        {/* Create Post Modal Overlay */}
        <AnimatePresence>
          {isComposerModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="w-full max-w-lg relative"
              >
                <button
                  onClick={() => setIsComposerModalOpen(false)}
                  className="absolute -top-3 -right-3 z-10 p-2 rounded-full bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700 shadow-xl"
                >
                  <X className="w-4 h-4" />
                </button>
                <PostComposer
                  isModal={true}
                  onPostCreated={() => setIsComposerModalOpen(false)}
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </SocialProvider>
  );
}
