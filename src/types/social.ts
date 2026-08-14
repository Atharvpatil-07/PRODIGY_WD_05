export interface User {
  id: string;
  username: string; // @handle without symbol
  handle: string; // @handle with symbol
  name: string;
  avatar: string;
  bio: string;
  location?: string;
  website?: string;
  banner?: string;
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
  verified?: boolean;
  joinedDate: string;
  postsCount?: number;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  user: User;
  content: string;
  createdAt: string;
  likesCount: number;
  isLiked: boolean;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  mediaType: 'image' | 'video' | 'none';
  mediaUrl?: string;
  hashtags: string[];
  userTags: string[];
  createdAt: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  comments: Comment[];
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  actor: User;
  postId?: string;
  postSnippet?: string;
  createdAt: string;
  isRead: boolean;
}

export interface TrendingTopic {
  id: string;
  name: string; // e.g. "#ProdigyInfotech"
  category: string;
  postsCount: number;
  isHot?: boolean;
}

export type TabType = 'feed' | 'explore' | 'notifications' | 'bookmarks' | 'profile';

export type FeedFilter = 'all' | 'following' | 'trending' | 'media';

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'error';
}
