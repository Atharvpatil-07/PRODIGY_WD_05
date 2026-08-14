import React, { useState } from 'react';
import { useSocial } from '../context/SocialContext';
import {
  Home,
  Compass,
  Bell,
  Bookmark,
  User as UserIcon,
  PlusSquare,
  Sun,
  Moon,
  Sparkles,
  RotateCcw,
  MoreHorizontal,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  onOpenComposer: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenComposer }) => {
  const {
    activeTab,
    setActiveTab,
    currentUser,
    unreadNotificationsCount,
    theme,
    toggleTheme,
    resetToDefaultData,
  } = useSocial();

  const [showUserMenu, setShowUserMenu] = useState(false);

  const navItems = [
    { id: 'feed', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : null,
    },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'profile', label: 'Profile', icon: UserIcon },
  ];

  return (
    <aside className="sticky top-0 h-screen w-16 lg:w-64 flex flex-col justify-between p-3 lg:p-4 border-r border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 transition-colors z-30 shrink-0">
      <div className="flex flex-col gap-6">
        {/* Logo & Brand */}
        <div
          onClick={() => setActiveTab('feed')}
          className="flex items-center gap-3 px-2 lg:px-3 py-2 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 fill-white/20" />
          </div>
          <div className="hidden lg:flex flex-col">
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-zinc-900 via-zinc-800 to-indigo-600 dark:from-white dark:via-zinc-200 dark:to-indigo-400 bg-clip-text text-transparent">
              Pulse
            </span>
            <span className="text-[10px] tracking-wider uppercase font-semibold text-indigo-500 dark:text-indigo-400">
              ProDigy Task-05
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`relative flex items-center gap-4 px-3 py-3 rounded-xl font-medium text-sm transition-all group ${
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/80 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'stroke-[2.5px]' : ''}`} />
                  {item.badge && (
                    <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="hidden lg:inline">{item.label}</span>

                {isActive && (
                  <motion.div
                    layoutId="activeSidebarIndicator"
                    className="absolute left-0 top-2 bottom-2 w-1 bg-indigo-600 dark:bg-indigo-500 rounded-r-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Primary Action Button */}
        <button
          onClick={onOpenComposer}
          className="flex items-center justify-center gap-2.5 w-full py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white shadow-lg shadow-indigo-500/25 active:scale-[0.98] transition-all cursor-pointer"
        >
          <PlusSquare className="w-5 h-5" />
          <span className="hidden lg:inline">Create Post</span>
        </button>
      </div>

      {/* Bottom Controls & User Profile */}
      <div className="flex flex-col gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
        >
          <div className="flex items-center gap-3">
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-indigo-400" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
            <span className="hidden lg:inline capitalize">{theme} Mode</span>
          </div>
          <div className="hidden lg:block w-8 h-4 rounded-full bg-zinc-300 dark:bg-zinc-800 p-0.5 relative transition-colors">
            <div
              className={`w-3 h-3 rounded-full bg-white dark:bg-indigo-400 shadow-sm transition-transform ${
                theme === 'dark' ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </div>
        </button>

        {/* Current User Pill */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center justify-between w-full p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/30 shrink-0"
              />
              <div className="hidden lg:flex flex-col min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-xs text-zinc-900 dark:text-zinc-100 truncate">
                    {currentUser.name}
                  </span>
                  {currentUser.verified && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500/10 shrink-0" />
                  )}
                </div>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                  {currentUser.handle}
                </span>
              </div>
            </div>
            <MoreHorizontal className="hidden lg:block w-4 h-4 text-zinc-400" />
          </button>

          {/* User Popover Menu */}
          {showUserMenu && (
            <div className="absolute bottom-14 left-0 w-56 p-1.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl z-50 text-xs font-medium">
              <button
                onClick={() => {
                  setActiveTab('profile');
                  setShowUserMenu(false);
                }}
                className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200"
              >
                <UserIcon className="w-4 h-4 text-indigo-500" />
                View Profile
              </button>
              <button
                onClick={() => {
                  resetToDefaultData();
                  setShowUserMenu(false);
                }}
                className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200"
              >
                <RotateCcw className="w-4 h-4 text-amber-500" />
                Reset Sample Data
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
