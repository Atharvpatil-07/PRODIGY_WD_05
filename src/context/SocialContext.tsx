import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User,
  Post,
  Notification,
  TrendingTopic,
  TabType,
  FeedFilter,
  ToastMessage,
  Comment,
} from '../types/social';
import { CURRENT_USER, MOCK_USERS, MOCK_POSTS, MOCK_NOTIFICATIONS, MOCK_TRENDING_TOPICS } from '../data/mockData';

interface SocialContextType {
  currentUser: User;
  users: User[];
  posts: Post[];
  notifications: Notification[];
  trendingTopics: TrendingTopic[];
  activeTab: TabType;
  profileUserId: string;
  selectedPostId: string | null;
  feedFilter: FeedFilter;
  searchQuery: string;
  theme: 'dark' | 'light';
  toasts: ToastMessage[];
  unreadNotificationsCount: number;
  
  // Actions
  createPost: (content: string, mediaUrl?: string, mediaType?: 'image' | 'video' | 'none', hashtags?: string[], userTags?: string[]) => void;
  toggleLikePost: (postId: string) => void;
  toggleBookmarkPost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  toggleLikeComment: (postId: string, commentId: string) => void;
  deleteComment: (postId: string, commentId: string) => void;
  deletePost: (postId: string) => void;
  toggleFollowUser: (userId: string) => void;
  updateCurrentUserProfile: (data: Partial<User>) => void;
  markNotificationsAsRead: () => void;
  clearNotifications: () => void;
  setSearchQuery: (query: string) => void;
  setActiveTab: (tab: TabType, userId?: string) => void;
  setFeedFilter: (filter: FeedFilter) => void;
  setSelectedPostId: (postId: string | null) => void;
  toggleTheme: () => void;
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
  resetToDefaultData: () => void;
}

const STORAGE_KEYS = {
  CURRENT_USER: 'pulse_social_current_user_v1',
  USERS: 'pulse_social_users_v1',
  POSTS: 'pulse_social_posts_v1',
  NOTIFS: 'pulse_social_notifs_v1',
  THEME: 'pulse_social_theme_v1',
};

const SocialContext = createContext<SocialContextType | undefined>(undefined);

export const SocialProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load initial state safely from localStorage
  const [currentUser, setCurrentUser] = useState<User>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      return saved ? JSON.parse(saved) : CURRENT_USER;
    } catch {
      return CURRENT_USER;
    }
  });

  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USERS);
      return saved ? JSON.parse(saved) : MOCK_USERS;
    } catch {
      return MOCK_USERS;
    }
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.POSTS);
      return saved ? JSON.parse(saved) : MOCK_POSTS;
    } catch {
      return MOCK_POSTS;
    }
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFS);
      return saved ? JSON.parse(saved) : MOCK_NOTIFICATIONS;
    } catch {
      return MOCK_NOTIFICATIONS;
    }
  });

  const [trendingTopics] = useState<TrendingTopic[]>(MOCK_TRENDING_TOPICS);
  const [activeTab, setActiveTabState] = useState<TabType>('feed');
  const [profileUserId, setProfileUserId] = useState<string>(CURRENT_USER.id);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [feedFilter, setFeedFilter] = useState<FeedFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return (saved === 'light' || saved === 'dark') ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  // Persist state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } catch (e) {
      console.warn('Failed to save currentUser to localStorage', e);
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch (e) {
      console.warn('Failed to save users to localStorage', e);
    }
  }, [users]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    } catch (e) {
      console.warn('Failed to save posts to localStorage', e);
    }
  }, [posts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTIFS, JSON.stringify(notifications));
    } catch (e) {
      console.warn('Failed to save notifications to localStorage', e);
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      console.warn('Failed to save theme to localStorage', e);
    }
  }, [theme]);

  // Toast Helpers
  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setActiveTab = (tab: TabType, userId?: string) => {
    setActiveTabState(tab);
    if (tab === 'profile') {
      setProfileUserId(userId || currentUser.id);
    }
    // Scroll top on main content
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length;

  // Actions implementation
  const createPost = (
    content: string,
    mediaUrl?: string,
    mediaType: 'image' | 'video' | 'none' = 'none',
    hashtags: string[] = [],
    userTags: string[] = []
  ) => {
    if (!content.trim() && (!mediaUrl || mediaType === 'none')) {
      addToast('Please enter post content or upload media', 'error');
      return;
    }

    // Auto extract hashtags if not explicitly provided
    const extractedHashtags = content.match(/#[a-zA-Z0-9_]+/g)?.map((tag) => tag.substring(1)) || [];
    const combinedHashtags = Array.from(new Set([...hashtags, ...extractedHashtags]));

    // Auto extract user mentions
    const extractedMentions = content.match(/@[a-zA-Z0-9_]+/g)?.map((tag) => tag.substring(1)) || [];
    const combinedUserTags = Array.from(new Set([...userTags, ...extractedMentions]));

    const newPost: Post = {
      id: `post_${Date.now()}`,
      userId: currentUser.id,
      user: currentUser,
      content,
      mediaType,
      mediaUrl,
      hashtags: combinedHashtags,
      userTags: combinedUserTags,
      createdAt: 'Just now',
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      isLiked: false,
      isBookmarked: false,
      comments: [],
    };

    setPosts((prev) => [newPost, ...prev]);
    setCurrentUser((prev) => ({
      ...prev,
      postsCount: (prev.postsCount || 0) + 1,
    }));

    addToast('Your post was published successfully! 🚀', 'success');
  };

  const toggleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const isLikedNow = !post.isLiked;
          const newLikesCount = isLikedNow ? post.likesCount + 1 : Math.max(0, post.likesCount - 1);

          // Add notification to post author if liked by current user and not own post
          if (isLikedNow && post.userId !== currentUser.id) {
            const newNotif: Notification = {
              id: `notif_${Date.now()}`,
              type: 'like',
              actor: currentUser,
              postId: post.id,
              postSnippet: post.content.substring(0, 50) + '...',
              createdAt: 'Just now',
              isRead: false,
            };
            setNotifications((n) => [newNotif, ...n]);
          }

          return {
            ...post,
            isLiked: isLikedNow,
            likesCount: newLikesCount,
          };
        }
        return post;
      })
    );
  };

  const toggleBookmarkPost = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const isBookmarkedNow = !post.isBookmarked;
          addToast(
            isBookmarkedNow ? 'Post saved to your bookmarks!' : 'Post removed from bookmarks',
            'info'
          );
          return {
            ...post,
            isBookmarked: isBookmarkedNow,
          };
        }
        return post;
      })
    );
  };

  const addComment = (postId: string, content: string) => {
    if (!content.trim()) return;

    const newComment: Comment = {
      id: `c_${Date.now()}`,
      postId,
      userId: currentUser.id,
      user: currentUser,
      content,
      createdAt: 'Just now',
      likesCount: 0,
      isLiked: false,
    };

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          // Notify post owner
          if (post.userId !== currentUser.id) {
            const newNotif: Notification = {
              id: `notif_${Date.now()}`,
              type: 'comment',
              actor: currentUser,
              postId: post.id,
              postSnippet: post.content.substring(0, 50) + '...',
              createdAt: 'Just now',
              isRead: false,
            };
            setNotifications((n) => [newNotif, ...n]);
          }

          return {
            ...post,
            commentsCount: post.commentsCount + 1,
            comments: [...post.comments, newComment],
          };
        }
        return post;
      })
    );

    addToast('Comment added!', 'success');
  };

  const toggleLikeComment = (postId: string, commentId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: post.comments.map((comment) => {
              if (comment.id === commentId) {
                const likedNow = !comment.isLiked;
                return {
                  ...comment,
                  isLiked: likedNow,
                  likesCount: likedNow ? comment.likesCount + 1 : Math.max(0, comment.likesCount - 1),
                };
              }
              return comment;
            }),
          };
        }
        return post;
      })
    );
  };

  const deleteComment = (postId: string, commentId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            commentsCount: Math.max(0, post.commentsCount - 1),
            comments: post.comments.filter((c) => c.id !== commentId),
          };
        }
        return post;
      })
    );
    addToast('Comment removed', 'info');
  };

  const deletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    addToast('Post deleted', 'info');
  };

  const toggleFollowUser = (targetUserId: string) => {
    setUsers((prevUsers) =>
      prevUsers.map((u) => {
        if (u.id === targetUserId) {
          const isFollowingNow = !u.isFollowing;
          const newFollowers = isFollowingNow
            ? u.followersCount + 1
            : Math.max(0, u.followersCount - 1);

          // Notify user if followed
          if (isFollowingNow) {
            const newNotif: Notification = {
              id: `notif_${Date.now()}`,
              type: 'follow',
              actor: currentUser,
              createdAt: 'Just now',
              isRead: false,
            };
            setNotifications((n) => [newNotif, ...n]);
          }

          addToast(
            isFollowingNow ? `You are now following ${u.name}` : `Unfollowed ${u.name}`,
            'info'
          );

          return {
            ...u,
            isFollowing: isFollowingNow,
            followersCount: newFollowers,
          };
        }
        return u;
      })
    );

    // Update current user following count
    setUsers((prevUsers) => {
      const targetUser = prevUsers.find((u) => u.id === targetUserId);
      const isFollowingNow = targetUser?.isFollowing;
      
      setCurrentUser((prev) => ({
        ...prev,
        followingCount: isFollowingNow
          ? prev.followingCount + 1
          : Math.max(0, prev.followingCount - 1),
      }));

      return prevUsers;
    });

    // Also update user reference in posts
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.userId === targetUserId) {
          return {
            ...post,
            user: {
              ...post.user,
              isFollowing: !post.user.isFollowing,
            },
          };
        }
        return post;
      })
    );
  };

  const updateCurrentUserProfile = (data: Partial<User>) => {
    const updatedUser = { ...currentUser, ...data };
    setCurrentUser(updatedUser);

    // Update in users array
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? updatedUser : u))
    );

    // Update in posts where current user is author
    setPosts((prev) =>
      prev.map((post) => {
        if (post.userId === currentUser.id) {
          return { ...post, user: updatedUser };
        }
        return post;
      })
    );

    addToast('Profile updated successfully! ✨', 'success');
  };

  const markNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
    addToast('Notifications cleared', 'info');
  };

  const resetToDefaultData = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.POSTS);
    localStorage.removeItem(STORAGE_KEYS.NOTIFS);
    setCurrentUser(CURRENT_USER);
    setUsers(MOCK_USERS);
    setPosts(MOCK_POSTS);
    setNotifications(MOCK_NOTIFICATIONS);
    addToast('Reset to default sample dataset', 'info');
  };

  return (
    <SocialContext.Provider
      value={{
        currentUser,
        users,
        posts,
        notifications,
        trendingTopics,
        activeTab,
        profileUserId,
        selectedPostId,
        feedFilter,
        searchQuery,
        theme,
        toasts,
        unreadNotificationsCount,

        createPost,
        toggleLikePost,
        toggleBookmarkPost,
        addComment,
        toggleLikeComment,
        deleteComment,
        deletePost,
        toggleFollowUser,
        updateCurrentUserProfile,
        markNotificationsAsRead,
        clearNotifications,
        setSearchQuery,
        setActiveTab,
        setFeedFilter,
        setSelectedPostId,
        toggleTheme,
        addToast,
        removeToast,
        resetToDefaultData,
      }}
    >
      {children}
    </SocialContext.Provider>
  );
};

export const useSocial = () => {
  const context = useContext(SocialContext);
  if (!context) {
    throw new Error('useSocial must be used within a SocialProvider');
  }
  return context;
};
