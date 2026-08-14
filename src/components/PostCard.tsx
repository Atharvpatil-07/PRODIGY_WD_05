import React, { useState } from 'react';
import { Post, User } from '../types/social';
import { useSocial } from '../context/SocialContext';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  CheckCircle2,
  Trash2,
  UserPlus,
  UserCheck,
  Send,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PostCardProps {
  post: Post;
  onOpenDetail?: (post: Post) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onOpenDetail }) => {
  const {
    currentUser,
    toggleLikePost,
    toggleBookmarkPost,
    addComment,
    toggleLikeComment,
    deleteComment,
    deletePost,
    toggleFollowUser,
    setActiveTab,
    setSearchQuery,
    addToast,
  } = useSocial();

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showDoubleTapHeart, setShowDoubleTapHeart] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const isOwner = post.userId === currentUser.id;

  const handleMediaDoubleTap = () => {
    if (!post.isLiked) {
      toggleLikePost(post.id);
    }
    setShowDoubleTapHeart(true);
    setTimeout(() => {
      setShowDoubleTapHeart(false);
    }, 900);
  };

  const handleAddCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText?.(`${window.location.origin}/post/${post.id}`);
    addToast('Post link copied to clipboard!', 'success');
  };

  const handleUserClick = (userId: string) => {
    setActiveTab('profile', userId);
  };

  const handleHashtagClick = (tag: string) => {
    setSearchQuery(`#${tag}`);
  };

  const renderFormattedContent = (text: string) => {
    const parts = text.split(/(\#[a-zA-Z0-9_]+|\@[a-zA-Z0-9_]+)/g);
    return parts.map((part, i) => {
      if (part.startsWith('#')) {
        const tag = part.substring(1);
        return (
          <span
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              handleHashtagClick(tag);
            }}
            className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline cursor-pointer"
          >
            {part}
          </span>
        );
      } else if (part.startsWith('@')) {
        const handle = part.substring(1);
        return (
          <span
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              setSearchQuery(`@${handle}`);
            }}
            className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline cursor-pointer"
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
      className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800/80 p-4 lg:p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            onClick={() => handleUserClick(post.user.id)}
            src={post.user.avatar}
            alt={post.user.name}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/20 cursor-pointer shrink-0 hover:opacity-90 transition-opacity"
          />

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span
                onClick={() => handleUserClick(post.user.id)}
                className="font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate cursor-pointer hover:underline"
              >
                {post.user.name}
              </span>
              {post.user.verified && (
                <CheckCircle2 className="w-4 h-4 text-indigo-500 fill-indigo-500/10 shrink-0" />
              )}
              <span className="text-zinc-400 dark:text-zinc-500 text-xs truncate">
                {post.user.handle}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700 text-xs">•</span>
              <span className="text-zinc-400 dark:text-zinc-500 text-xs">
                {post.createdAt}
              </span>
            </div>
            {post.user.bio && (
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate max-w-md">
                {post.user.bio}
              </p>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {!isOwner && (
            <button
              onClick={() => toggleFollowUser(post.userId)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                post.user.isFollowing
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-600/20'
              }`}
            >
              {post.user.isFollowing ? (
                <>
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Following</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Follow</span>
                </>
              )}
            </button>
          )}

          {/* Options Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1.5 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-8 w-44 p-1.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl z-30 text-xs">
                {isOwner && (
                  <button
                    onClick={() => {
                      deletePost(post.id);
                      setShowMenu(false);
                    }}
                    className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete Post
                  </button>
                )}
                <button
                  onClick={() => {
                    handleShare();
                    setShowMenu(false);
                  }}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Copy Share Link
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Text Content */}
      <div className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200 mb-3 whitespace-pre-line">
        {renderFormattedContent(post.content)}
      </div>

      {/* Post Media with Double-Tap Heart */}
      {post.mediaType !== 'none' && post.mediaUrl && (
        <div
          onDoubleClick={handleMediaDoubleTap}
          className="relative rounded-xl overflow-hidden mb-3 bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 cursor-pointer select-none group"
        >
          {post.mediaType === 'image' ? (
            <img
              src={post.mediaUrl}
              alt="Post attachment"
              className="w-full max-h-[480px] object-cover group-hover:scale-[1.01] transition-transform duration-300"
            />
          ) : (
            <video src={post.mediaUrl} controls className="w-full max-h-[480px] object-cover" />
          )}

          {/* Double Tap Heart Animation Overlay */}
          <AnimatePresence>
            {showDoubleTapHeart && (
              <motion.div
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 1.2 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.35, ease: 'backOut' }}
                className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px] pointer-events-none"
              >
                <Heart className="w-24 h-24 text-rose-500 fill-rose-500 drop-shadow-2xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Action Buttons Bar */}
      <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800/60 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center gap-4">
          {/* Like Button */}
          <button
            onClick={() => toggleLikePost(post.id)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-all ${
              post.isLiked
                ? 'text-rose-500 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30'
                : 'hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            <motion.div
              animate={{ scale: post.isLiked ? [1, 1.3, 1] : 1 }}
              transition={{ duration: 0.2 }}
            >
              <Heart
                className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`}
              />
            </motion.div>
            <span>{post.likesCount}</span>
          </button>

          {/* Comment Toggle */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{post.commentsCount}</span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">{post.sharesCount}</span>
          </button>
        </div>

        {/* Bookmark Button */}
        <button
          onClick={() => toggleBookmarkPost(post.id)}
          className={`p-2 rounded-xl transition-all ${
            post.isBookmarked
              ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
              : 'hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
          }`}
          title={post.isBookmarked ? 'Remove Bookmark' : 'Save Post'}
        >
          <Bookmark className={`w-4 h-4 ${post.isBookmarked ? 'fill-indigo-600 dark:fill-indigo-400' : ''}`} />
        </button>
      </div>

      {/* Expandable Comments Drawer */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-col gap-3"
          >
            {/* Comment Input */}
            <form onSubmit={handleAddCommentSubmit} className="flex gap-2">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover ring-1 ring-indigo-500/30 shrink-0"
              />
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold text-xs transition-all shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* Comment Stream */}
            <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto pr-1">
              {post.comments.length === 0 ? (
                <p className="text-center text-xs text-zinc-400 py-3">
                  No comments yet. Be the first to start the conversation!
                </p>
              ) : (
                post.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="flex gap-2.5 p-2 rounded-xl bg-zinc-50/60 dark:bg-zinc-800/40 text-xs"
                  >
                    <img
                      onClick={() => handleUserClick(comment.user.id)}
                      src={comment.user.avatar}
                      alt={comment.user.name}
                      className="w-7 h-7 rounded-full object-cover shrink-0 cursor-pointer"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            onClick={() => handleUserClick(comment.user.id)}
                            className="font-bold text-zinc-900 dark:text-zinc-200 cursor-pointer hover:underline"
                          >
                            {comment.user.name}
                          </span>
                          <span className="text-[10px] text-zinc-400">{comment.createdAt}</span>
                        </div>

                        {comment.userId === currentUser.id && (
                          <button
                            onClick={() => deleteComment(post.id, comment.id)}
                            className="text-zinc-400 hover:text-rose-500 p-1"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <p className="text-zinc-700 dark:text-zinc-300 mt-0.5 leading-snug">
                        {comment.content}
                      </p>

                      <div className="flex items-center gap-3 mt-1.5 text-[10px] text-zinc-400 font-medium">
                        <button
                          onClick={() => toggleLikeComment(post.id, comment.id)}
                          className={`flex items-center gap-1 hover:text-rose-500 ${
                            comment.isLiked ? 'text-rose-500 font-bold' : ''
                          }`}
                        >
                          <Heart
                            className={`w-3 h-3 ${comment.isLiked ? 'fill-rose-500' : ''}`}
                          />
                          <span>{comment.likesCount}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};
