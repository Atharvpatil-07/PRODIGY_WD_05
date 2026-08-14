import React, { useState } from 'react';
import { useSocial } from '../context/SocialContext';
import { Bell, Heart, MessageCircle, UserPlus, AtSign, Check, Trash2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const NotificationsView: React.FC = () => {
  const {
    notifications,
    markNotificationsAsRead,
    clearNotifications,
    setActiveTab,
  } = useSocial();

  const [filter, setFilter] = useState<'all' | 'like' | 'comment' | 'follow'>('all');

  const filteredNotifs = notifications.filter((n) => {
    if (filter === 'all') return true;
    return n.type === filter;
  });

  return (
    <div className="flex flex-col gap-4 max-w-2xl w-full mx-auto pb-12">
      {/* Notifications Header */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-extrabold text-base text-zinc-900 dark:text-white">
              Notifications
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Activity updates and interactions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={markNotificationsAsRead}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 transition-colors"
          >
            <Check className="w-3.5 h-3.5 text-indigo-500" />
            <span>Mark Read</span>
          </button>
          <button
            onClick={clearNotifications}
            className="p-2 rounded-xl text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            title="Clear all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'all', label: 'All Updates' },
          { id: 'like', label: 'Likes' },
          { id: 'comment', label: 'Comments' },
          { id: 'follow', label: 'Follows' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setFilter(item.id as any)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              filter === item.id
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Notifications List Stream */}
      <div className="flex flex-col gap-2.5">
        {filteredNotifs.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
            No notifications found in this view.
          </div>
        ) : (
          filteredNotifs.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => {
                if (notif.type === 'follow') {
                  setActiveTab('profile', notif.actor.id);
                } else {
                  setActiveTab('feed');
                }
              }}
              className={`flex items-start gap-3 p-4 rounded-2xl border transition-all cursor-pointer ${
                notif.isRead
                  ? 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800/80 opacity-90'
                  : 'bg-indigo-50/50 dark:bg-zinc-800/80 border-indigo-200 dark:border-indigo-800/50 font-medium'
              }`}
            >
              {/* Type Badge Icon */}
              <div className="relative shrink-0">
                <img
                  src={notif.actor.avatar}
                  alt={notif.actor.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/20"
                />
                <div
                  className={`absolute -bottom-1 -right-1 p-1 rounded-full text-white shadow-sm ${
                    notif.type === 'like'
                      ? 'bg-rose-500'
                      : notif.type === 'comment'
                      ? 'bg-indigo-600'
                      : notif.type === 'follow'
                      ? 'bg-emerald-500'
                      : 'bg-amber-500'
                  }`}
                >
                  {notif.type === 'like' && <Heart className="w-2.5 h-2.5 fill-white" />}
                  {notif.type === 'comment' && <MessageCircle className="w-2.5 h-2.5" />}
                  {notif.type === 'follow' && <UserPlus className="w-2.5 h-2.5" />}
                  {notif.type === 'mention' && <AtSign className="w-2.5 h-2.5" />}
                </div>
              </div>

              {/* Text content */}
              <div className="flex-1 min-w-0 text-xs leading-relaxed">
                <p className="text-zinc-800 dark:text-zinc-200">
                  <strong className="font-bold text-zinc-900 dark:text-white mr-1">
                    {notif.actor.name}
                  </strong>
                  {notif.type === 'like' && 'liked your post'}
                  {notif.type === 'comment' && 'commented on your post'}
                  {notif.type === 'follow' && 'started following you'}
                  {notif.type === 'mention' && 'mentioned you in a post'}
                </p>

                {notif.postSnippet && (
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5 italic">
                    "{notif.postSnippet}"
                  </p>
                )}

                <span className="text-[10px] text-zinc-400 mt-1 block font-medium">
                  {notif.createdAt}
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
