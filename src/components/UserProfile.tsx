import React, { useState } from 'react';
import { useSocial } from '../context/SocialContext';
import { PostCard } from './PostCard';
import { EditProfileModal } from './EditProfileModal';
import {
  MapPin,
  Globe,
  Calendar,
  CheckCircle2,
  Edit3,
  UserPlus,
  UserCheck,
  Grid,
  Heart,
  Bookmark,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const UserProfile: React.FC = () => {
  const {
    currentUser,
    users,
    posts,
    profileUserId,
    toggleFollowUser,
  } = useSocial();

  const [activeSubTab, setActiveSubTab] = useState<'posts' | 'likes' | 'bookmarks' | 'media'>('posts');
  const [showEditModal, setShowEditModal] = useState(false);

  // Find target user profile
  const targetUser = users.find((u) => u.id === profileUserId) || currentUser;
  const isSelf = targetUser.id === currentUser.id;

  // Filter posts for this user
  const userPosts = posts.filter((p) => p.userId === targetUser.id);
  const likedPosts = posts.filter((p) => p.isLiked);
  const bookmarkedPosts = posts.filter((p) => p.isBookmarked);
  const mediaPosts = userPosts.filter((p) => p.mediaType !== 'none');

  const displayedPosts =
    activeSubTab === 'posts'
      ? userPosts
      : activeSubTab === 'likes'
      ? likedPosts
      : activeSubTab === 'bookmarks'
      ? bookmarkedPosts
      : mediaPosts;

  return (
    <div className="flex flex-col gap-4 max-w-2xl w-full mx-auto pb-12">
      {/* Profile Card Container */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
        {/* Banner */}
        <div className="h-44 sm:h-52 w-full bg-gradient-to-r from-indigo-900 via-indigo-600 to-rose-600 relative overflow-hidden">
          {targetUser.banner ? (
            <img
              src={targetUser.banner}
              alt="Profile banner"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 to-indigo-950 opacity-80" />
          )}
        </div>

        {/* Profile Details Header */}
        <div className="px-5 pb-5 relative">
          {/* Avatar and Action Button row */}
          <div className="flex items-end justify-between -mt-16 sm:-mt-20 mb-4">
            <div className="relative">
              <img
                src={targetUser.avatar}
                alt={targetUser.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover ring-4 ring-white dark:ring-zinc-900 shadow-xl bg-zinc-800"
              />
            </div>

            {isSelf ? (
              <button
                onClick={() => setShowEditModal(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-all cursor-pointer shadow-sm"
              >
                <Edit3 className="w-3.5 h-3.5 text-indigo-500" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <button
                onClick={() => toggleFollowUser(targetUser.id)}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold transition-all shadow-md cursor-pointer ${
                  targetUser.isFollowing
                    ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20'
                }`}
              >
                {targetUser.isFollowing ? (
                  <>
                    <UserCheck className="w-4 h-4" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>Follow</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Identity & Verified */}
          <div className="mb-3">
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-xl text-zinc-900 dark:text-white">
                {targetUser.name}
              </h1>
              {targetUser.verified && (
                <CheckCircle2 className="w-5 h-5 text-indigo-500 fill-indigo-500/10 shrink-0" />
              )}
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{targetUser.handle}</p>
          </div>

          {/* Bio */}
          {targetUser.bio && (
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
              {targetUser.bio}
            </p>
          )}

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-zinc-500 dark:text-zinc-400 mb-4">
            {targetUser.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>{targetUser.location}</span>
              </div>
            )}
            {targetUser.website && (
              <a
                href={targetUser.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{targetUser.website.replace('https://', '')}</span>
              </a>
            )}
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              <span>{targetUser.joinedDate}</span>
            </div>
          </div>

          {/* Metrics */}
          <div className="flex items-center gap-6 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs">
            <div>
              <span className="font-extrabold text-zinc-900 dark:text-white mr-1">
                {targetUser.followingCount}
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">Following</span>
            </div>
            <div>
              <span className="font-extrabold text-zinc-900 dark:text-white mr-1">
                {targetUser.followersCount}
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">Followers</span>
            </div>
            <div>
              <span className="font-extrabold text-zinc-900 dark:text-white mr-1">
                {userPosts.length}
              </span>
              <span className="text-zinc-500 dark:text-zinc-400">Posts</span>
            </div>
          </div>
        </div>

        {/* Sub-Tabs Bar */}
        <div className="flex items-center justify-around border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          {[
            { id: 'posts', label: 'Posts', icon: Grid },
            { id: 'media', label: 'Media', icon: ImageIcon },
            { id: 'likes', label: 'Likes', icon: Heart },
            ...(isSelf ? [{ id: 'bookmarks', label: 'Bookmarks', icon: Bookmark }] : []),
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600 dark:border-indigo-500 dark:text-indigo-400'
                    : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Tab Content Stream */}
      <div className="flex flex-col gap-4 mt-2">
        {displayedPosts.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
            No {activeSubTab} to show here yet.
          </div>
        ) : (
          displayedPosts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditModal && <EditProfileModal onClose={() => setShowEditModal(false)} />}
      </AnimatePresence>
    </div>
  );
};
