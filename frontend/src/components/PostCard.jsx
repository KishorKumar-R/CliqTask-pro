import React, { useState } from 'react';
import { MessageCircle, Send, MoreHorizontal } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post }) => {
  const { user } = useAuth();
  const [liked, setLiked] = useState(post.user_liked || false);
  const [disliked, setDisliked] = useState(post.user_disliked || false);
  const [likesCount, setLikesCount] = useState(post.likes_count || 0);
  const [dislikesCount, setDislikesCount] = useState(post.dislikes_count || 0);

  const handleLike = async () => {
    if (!user) return;
    
    const prevLiked = liked;
    const prevDisliked = disliked;
    
    if (liked) {
      setLiked(false);
      setLikesCount(prev => prev - 1);
    } else {
      setLiked(true);
      setLikesCount(prev => prev + 1);
      if (disliked) {
        setDisliked(false);
        setDislikesCount(prev => prev - 1);
      }
    }

    try {
      await api.post(`/posts/${post.id}/like`);
    } catch (err) {
      setLiked(prevLiked);
      setDisliked(prevDisliked);
      setLikesCount(post.likes_count);
      setDislikesCount(post.dislikes_count);
    }
  };

  const handleDislike = async () => {
    if (!user) return;
    
    const prevLiked = liked;
    const prevDisliked = disliked;
    
    if (disliked) {
      setDisliked(false);
      setDislikesCount(prev => prev - 1);
    } else {
      setDisliked(true);
      setDislikesCount(prev => prev + 1);
      if (liked) {
        setLiked(false);
        setLikesCount(prev => prev - 1);
      }
    }

    try {
      await api.post(`/posts/${post.id}/dislike`);
    } catch (err) {
      setLiked(prevLiked);
      setDisliked(prevDisliked);
      setLikesCount(post.likes_count);
      setDislikesCount(post.dislikes_count);
    }
  };

  return (
    <div className="bg-[var(--flux-bg-surface)] border-y md:border border-[var(--flux-border-primary)] md:rounded-[var(--flux-radius-xl)] mb-4 overflow-hidden transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--flux-brand-primary)] to-[var(--flux-brand-secondary)] p-0.5 shadow-[var(--flux-shadow-glow-brand)]">
            <img 
              src={post.avatar_url || `https://ui-avatars.com/api/?name=${post.username}&background=0D1117&color=fff`} 
              className="w-full h-full rounded-full border-2 border-[var(--flux-bg-surface)] object-cover"
              alt={post.username}
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
               <span className="font-bold text-[var(--flux-text-primary)] text-sm">@{post.username}</span>
               <span className="text-[var(--flux-text-muted)] text-[10px] uppercase font-bold tracking-widest mt-0.5">2h</span>
            </div>
            <p className="text-[var(--flux-text-secondary)] text-[11px] font-medium tracking-wide italic opacity-80">{post.location || 'Unknown Reality'}</p>
          </div>
        </div>
        <button className="p-2 text-[var(--flux-text-muted)] hover:text-[var(--flux-text-primary)] transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Media */}
      <div className="aspect-square bg-black overflow-hidden group">
        <img 
          src={post.image_url} 
          className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" 
          alt="" 
        />
      </div>

      {/* Interaction Panel */}
      <div className="flex items-center justify-between py-3 px-4 border-t border-b border-[var(--flux-border-primary)] bg-[var(--flux-bg-surface)]">
        <div className="flex items-center gap-6">
          {/* LIKE BUTTON */}
          <button 
            onClick={handleLike}
            className="flex items-center gap-2 group focus:outline-none transition-all duration-200"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-[var(--flux-transition-spring)] ${
              liked 
                ? 'bg-[var(--flux-like-bg)] border border-[var(--flux-like-border)] text-[var(--flux-like)] shadow-[var(--flux-shadow-glow-like)]' 
                : 'bg-transparent border border-[var(--flux-border-primary)] text-[var(--flux-text-secondary)] hover:text-[var(--flux-like)] hover:bg-[var(--flux-like-bg)] hover:border-[var(--flux-like-border)]'
            } active:scale-95`}>
              <svg className={`w-5 h-5 transition-transform duration-[var(--flux-transition-spring)] ${liked ? 'fill-current scale-110' : 'fill-none stroke-current stroke-2 group-hover:scale-110'}`} viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <span className={`text-sm font-bold tracking-tight ${liked ? 'text-[var(--flux-like)]' : 'text-[var(--flux-text-secondary)]'}`}>
              {likesCount >= 1000 ? (likesCount/1000).toFixed(1)+'k' : likesCount}
            </span>
          </button>

          {/* DISLIKE BUTTON */}
          <button 
            onClick={handleDislike}
            className="flex items-center gap-2 group focus:outline-none transition-all duration-200"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-[var(--flux-transition-spring)] ${
              disliked 
                ? 'bg-[var(--flux-dislike-bg)] border border-[var(--flux-dislike-border)] text-[var(--flux-dislike)] shadow-[var(--flux-shadow-glow-dislike)]' 
                : 'bg-transparent border border-[var(--flux-border-primary)] text-[var(--flux-text-secondary)] hover:text-[var(--flux-dislike)] hover:bg-[var(--flux-dislike-bg)] hover:border-[var(--flux-dislike-border)]'
            } active:scale-95`}>
              <svg className={`w-5 h-5 transition-transform duration-[var(--flux-transition-spring)] ${disliked ? 'fill-current scale-110' : 'fill-none stroke-current stroke-2 group-hover:scale-110'}`} viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09M12 5.09V21.35" />
                <path d="M12 5.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35" />
              </svg>
            </div>
            <span className={`text-sm font-bold tracking-tight ${disliked ? 'text-[var(--flux-dislike)]' : 'text-[var(--flux-text-secondary)]'}`}>
              {dislikesCount >= 1000 ? (dislikesCount/1000).toFixed(1)+'k' : dislikesCount}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-[var(--flux-text-secondary)] hover:text-[var(--flux-text-primary)] transition-colors active:scale-90">
            <MessageCircle size={24} className="stroke-[1.5px]" />
          </button>
          <button className="text-[var(--flux-text-secondary)] hover:text-[var(--flux-text-primary)] transition-colors active:scale-90">
            <Send size={24} className="stroke-[1.5px]" />
          </button>
        </div>
      </div>

      {/* Caption & Comments Area */}
      <div className="p-4 pt-3 space-y-3">
        <p className="text-sm leading-relaxed">
          <span className="font-bold text-[var(--flux-text-primary)] mr-2">@{post.username}</span>
          <span className="text-[var(--flux-text-secondary)]">{post.caption}</span>
        </p>
        
        {post.comments_count > 0 && (
          <div className="space-y-1.5">
            <button className="text-[var(--flux-text-muted)] text-xs font-bold uppercase tracking-wider hover:text-[var(--flux-text-secondary)] transition-colors">
              View all {post.comments_count} comments
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;
