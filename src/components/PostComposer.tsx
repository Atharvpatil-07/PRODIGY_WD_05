import React, { useState } from 'react';
import { useSocial } from '../context/SocialContext';
import {
  Image as ImageIcon,
  Video,
  Hash,
  AtSign,
  X,
  Send,
  Sparkles,
  Smile,
  Globe,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PostComposerProps {
  onPostCreated?: () => void;
  isModal?: boolean;
}

const PRESET_MEDIA = [
  { label: 'Code Workspace', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800' },
  { label: 'AI Graphics', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800' },
  { label: 'Design System', url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800' },
  { label: 'Tech Setup', url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800' },
  { label: 'Cloud Servers', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800' },
];

const SUGGESTED_HASHTAGS = ['ProdigyInfotech', 'webdev', 'ReactJS', 'AI', 'UIUX', 'coding', 'TailwindCSS'];

export const PostComposer: React.FC<PostComposerProps> = ({ onPostCreated, isModal = false }) => {
  const { currentUser, users, createPost } = useSocial();

  const [content, setContent] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video' | 'none'>('none');
  const [showMediaInput, setShowMediaInput] = useState(false);
  const [showTagSelector, setShowTagSelector] = useState(false);
  const [selectedUserTags, setSelectedUserTags] = useState<string[]>([]);
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([]);

  const MAX_CHARS = 280;
  const remainingChars = MAX_CHARS - content.length;
  const isOverLimit = remainingChars < 0;

  const handlePublish = () => {
    if (!content.trim() && mediaType === 'none') return;
    if (isOverLimit) return;

    createPost(content, mediaUrl, mediaType, selectedHashtags, selectedUserTags);

    // Reset Form
    setContent('');
    setMediaUrl('');
    setMediaType('none');
    setShowMediaInput(false);
    setShowTagSelector(false);
    setSelectedUserTags([]);
    setSelectedHashtags([]);

    if (onPostCreated) onPostCreated();
  };

  const handleAddHashtag = (tag: string) => {
    if (!selectedHashtags.includes(tag)) {
      setSelectedHashtags([...selectedHashtags, tag]);
    }
    if (!content.includes(`#${tag}`)) {
      setContent((prev) => `${prev.trim()} #${tag} `);
    }
  };

  const handleAddUserTag = (handle: string) => {
    const cleanHandle = handle.replace('@', '');
    if (!selectedUserTags.includes(cleanHandle)) {
      setSelectedUserTags([...selectedUserTags, cleanHandle]);
    }
    if (!content.includes(`@${cleanHandle}`)) {
      setContent((prev) => `${prev.trim()} @${cleanHandle} `);
    }
    setShowTagSelector(false);
  };

  const handleSelectPresetMedia = (url: string) => {
    setMediaUrl(url);
    setMediaType('image');
  };

  return (
    <div
      className={`bg-white dark:bg-zinc-900/90 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm transition-all ${
        isModal ? 'shadow-2xl' : ''
      }`}
    >
      <div className="flex gap-3">
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/20 shrink-0"
        />

        <div className="flex-1 min-w-0">
          {/* Post Audience Indicator */}
          <div className="flex items-center gap-1.5 text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-2">
            <Globe className="w-3.5 h-3.5" />
            <span>Everyone can reply</span>
          </div>

          {/* Text Area */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What is happening in your tech world? Use #hashtags or @mentions..."
            rows={isModal ? 4 : 3}
            className="w-full bg-transparent resize-none outline-none text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 text-sm leading-relaxed"
          />

          {/* Media Preview Box */}
          <AnimatePresence>
            {mediaType !== 'none' && mediaUrl && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative rounded-xl overflow-hidden mt-2 mb-3 max-h-64 group bg-black/5 dark:bg-black/40 border border-zinc-200 dark:border-zinc-800"
              >
                {mediaType === 'image' ? (
                  <img src={mediaUrl} alt="Post attachment" className="w-full h-56 object-cover" />
                ) : (
                  <video src={mediaUrl} controls className="w-full h-56 object-cover" />
                )}
                <button
                  onClick={() => {
                    setMediaUrl('');
                    setMediaType('none');
                  }}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 hover:bg-rose-600 text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Custom Media Picker Input */}
          <AnimatePresence>
            {showMediaInput && mediaType === 'none' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="my-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 text-xs flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                    Attach Image or Video URL
                  </span>
                  <button
                    onClick={() => setShowMediaInput(false)}
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Paste high-res image URL (e.g., Unsplash link)..."
                  value={mediaUrl}
                  onChange={(e) => {
                    setMediaUrl(e.target.value);
                    if (e.target.value.trim()) setMediaType('image');
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs outline-none focus:border-indigo-500"
                />

                {/* Preset Options Quick Picker */}
                <div className="flex flex-col gap-1.5 pt-1">
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                    Or select sample media preset:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PRESET_MEDIA.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectPresetMedia(preset.url)}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-indigo-500 text-zinc-700 dark:text-zinc-300 text-[11px] font-medium transition-all"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* User Mention Dropdown */}
          <AnimatePresence>
            {showTagSelector && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="my-2 p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-xl max-h-40 overflow-y-auto"
              >
                <span className="block px-2 py-1 text-[11px] font-semibold text-zinc-400">
                  Tag user in this post:
                </span>
                {users
                  .filter((u) => u.id !== currentUser.id)
                  .map((u) => (
                    <button
                      key={u.id}
                      onClick={() => handleAddUserTag(u.username)}
                      className="flex items-center gap-2.5 w-full px-2 py-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-zinc-700/60 text-left text-xs text-zinc-800 dark:text-zinc-200 transition-colors"
                    >
                      <img src={u.avatar} alt={u.name} className="w-5 h-5 rounded-full object-cover" />
                      <span className="font-medium truncate">{u.name}</span>
                      <span className="text-zinc-400 text-[11px] truncate">{u.handle}</span>
                    </button>
                  ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hashtag Suggestions */}
          <div className="flex flex-wrap items-center gap-1.5 my-2">
            <span className="text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 mr-1">
              Popular Tags:
            </span>
            {SUGGESTED_HASHTAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleAddHashtag(tag)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-all ${
                  selectedHashtags.includes(tag) || content.includes(`#${tag}`)
                    ? 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30'
                    : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* Toolbar & Action Bar */}
          <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowMediaInput(!showMediaInput)}
                className="p-2 rounded-xl text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors"
                title="Attach Image"
              >
                <ImageIcon className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowMediaInput(true);
                  setMediaType('video');
                }}
                className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                title="Attach Video"
              >
                <Video className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowTagSelector(!showTagSelector)}
                className="p-2 rounded-xl text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors"
                title="Tag @username"
              >
                <AtSign className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleAddHashtag('ProdigyInfotech')}
                className="p-2 rounded-xl text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                title="Add #hashtag"
              >
                <Hash className="w-4 h-4" />
              </button>
            </div>

            {/* Character Count Ring & Publish Button */}
            <div className="flex items-center gap-3">
              <span
                className={`text-xs font-semibold ${
                  isOverLimit
                    ? 'text-rose-500'
                    : remainingChars < 20
                    ? 'text-amber-500'
                    : 'text-zinc-400'
                }`}
              >
                {remainingChars}
              </span>

              <button
                type="button"
                onClick={handlePublish}
                disabled={(!content.trim() && mediaType === 'none') || isOverLimit}
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:hover:bg-indigo-600 text-white shadow-md shadow-indigo-600/20 active:scale-95 transition-all cursor-pointer"
              >
                <span>Publish</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
