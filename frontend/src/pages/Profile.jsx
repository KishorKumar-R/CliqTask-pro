import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Grid, Heart, HeartCrack, Settings, MoreHorizontal } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AuthenticityGauge = ({ score }) => {
  const percentage = score || 0;
  return (
    <div className="relative w-20 h-20 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
        <path 
          className="text-[var(--flux-border-primary)]" 
          stroke="currentColor" 
          strokeWidth="3" 
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
        />
        <path 
          className="text-[var(--flux-brand-primary)] drop-shadow-[0_0_6px_var(--flux-brand-primary)]" 
          strokeDasharray={`${percentage}, 100`} 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-xs font-bold text-[var(--flux-text-primary)]">{percentage}%</span>
        <span className="text-[8px] uppercase tracking-wider text-[var(--flux-text-secondary)] font-medium">True</span>
      </div>
    </div>
  );
};

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const profileId = id || currentUser?.id;

  useEffect(() => {
    if (profileId) {
      fetchProfile();
    }
  }, [profileId]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/users/${profileId}/profile`);
      setProfile(response.data);
    } catch (err) {
      console.error(err);
      setError('Profile unavailable. Showing preview data.');
      // Mock data for preview
      setProfile({
        id: profileId,
        username: 'alex_wanderer',
        full_name: 'Alex Wanderer',
        bio: 'Capturing light in dark corners. Tokyo, Japan. alexwanderer.com',
        avatar_url: null,
        posts_count: 1200,
        followers_count: 24500,
        following_count: 852,
        total_likes: 148500,
        total_dislikes: 6200,
        posts: Array(9).fill(null).map((_, i) => ({
          id: i,
          image_url: `https://images.unsplash.com/photo-${1500000000000 + i}?w=400&auto=format&fit=crop`,
          likes_count: 1200,
          dislikes_count: 50
        }))
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-[var(--flux-text-secondary)]">Loading profile...</div>;

  const authenticityScore = profile 
    ? Math.round((profile.total_likes / (profile.total_likes + profile.total_dislikes || 1)) * 1000) / 10 
    : 0;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-12 mb-12">
        <div className="relative mb-6 md:mb-0">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-tr from-[var(--flux-brand-primary)] to-[var(--flux-brand-secondary)] p-1 shadow-[var(--flux-shadow-glow-brand)]">
            <img 
              src={profile.avatar_url || `https://ui-avatars.com/api/?name=${profile.username}&background=0D1117&color=fff&size=200`} 
              className="w-full h-full rounded-full border-4 border-[var(--flux-bg-page)] object-cover"
              alt={profile.username}
            />
          </div>
          {currentUser?.id === profile.id && (
            <div className="absolute -bottom-1 -right-1 bg-[var(--flux-brand-primary)] p-1.5 rounded-full border-2 border-[var(--flux-bg-page)] shadow-lg cursor-pointer">
              <Settings size={14} className="text-white" />
            </div>
          )}
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-6">
            <h1 className="text-2xl font-bold text-[var(--flux-text-primary)]">@{profile.username}</h1>
            <div className="flex justify-center space-x-2">
              {currentUser?.id === profile.id ? (
                <>
                  <button className="bg-[var(--flux-bg-surface-secondary)] hover:bg-[var(--flux-bg-surface-tertiary)] text-[var(--flux-text-primary)] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors border border-[var(--flux-border-primary)]">
                    Edit Profile
                  </button>
                  <button className="bg-[var(--flux-bg-surface-secondary)] hover:bg-[var(--flux-bg-surface-tertiary)] text-[var(--flux-text-primary)] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors border border-[var(--flux-border-primary)]">
                    Analytics
                  </button>
                </>
              ) : (
                <button className="flux-button-primary px-8 py-1.5 text-sm">
                  Follow
                </button>
              )}
            </div>
          </div>

          <div className="flex justify-center md:justify-start space-x-8 mb-4">
            <div><span className="font-bold text-[var(--flux-text-primary)]">{profile.posts_count?.toLocaleString() || profile.posts?.length}</span> <span className="text-[var(--flux-text-secondary)] text-sm">posts</span></div>
            <div><span className="font-bold text-[var(--flux-text-primary)]">{profile.followers_count?.toLocaleString()}</span> <span className="text-[var(--flux-text-secondary)] text-sm">followers</span></div>
            <div><span className="font-bold text-[var(--flux-text-primary)]">{profile.following_count?.toLocaleString()}</span> <span className="text-[var(--flux-text-secondary)] text-sm">following</span></div>
          </div>

          <div className="max-w-md mx-auto md:mx-0">
            <p className="font-semibold text-[var(--flux-text-primary)] mb-1">{profile.full_name || profile.username}</p>
            <p className="text-[var(--flux-text-secondary)] text-sm whitespace-pre-wrap leading-relaxed">{profile.bio}</p>
          </div>
        </div>
      </div>

      {/* Flux Metrics Dashboard Card */}
      <div className="bg-[var(--flux-bg-surface-secondary)] backdrop-blur-md border border-[var(--flux-border-primary)] rounded-[var(--flux-radius-xl)] p-6 mb-12 shadow-[var(--flux-shadow-lg)]">
        <div className="grid grid-cols-3 items-center">
          <div className="text-center border-r border-[var(--flux-border-primary)]">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <span className="text-xl font-bold text-[var(--flux-text-primary)]">{(profile.total_likes / 1000).toFixed(1)}k</span>
              <svg className="w-4 h-4 text-[var(--flux-like)] fill-current" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <span className="text-[var(--flux-text-muted)] text-[10px] uppercase font-bold tracking-widest">Total Likes</span>
          </div>
          
          <div className="text-center border-r border-[var(--flux-border-primary)]">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <span className="text-xl font-bold text-[var(--flux-text-primary)]">{(profile.total_dislikes / 1000).toFixed(1)}k</span>
              <div className="text-[var(--flux-dislike)]">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09M12 5.09V21.35" />
                  <path d="M12 5.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35" />
                </svg>
              </div>
            </div>
            <span className="text-[var(--flux-text-muted)] text-[10px] uppercase font-bold tracking-widest">Total Dislikes</span>
          </div>

          <div className="flex flex-col items-center">
            <AuthenticityGauge score={authenticityScore} />
            <span className="text-[var(--flux-text-muted)] text-[10px] uppercase font-bold tracking-widest mt-2">Authenticity</span>
          </div>
        </div>
      </div>

      {/* Media Tabs */}
      <div className="flex justify-center space-x-12 border-t border-[var(--flux-border-primary)] mb-8">
        <button className="flex items-center space-x-2 border-t-2 border-[var(--flux-text-primary)] py-4 text-xs font-bold uppercase tracking-widest text-[var(--flux-text-primary)]">
          <Grid size={16} />
          <span>Posts</span>
        </button>
        <button className="flex items-center space-x-2 border-t-2 border-transparent py-4 text-xs font-bold uppercase tracking-widest text-[var(--flux-text-muted)] hover:text-[var(--flux-text-secondary)] transition-colors">
          <Heart size={16} />
          <span>Liked</span>
        </button>
      </div>

      {/* Post Grid */}
      <div className="grid grid-cols-3 gap-1 md:gap-4">
        {profile.posts?.map((post) => (
          <div key={post.id} className="aspect-square relative group cursor-pointer overflow-hidden rounded-md bg-[var(--flux-bg-surface)]">
            <img src={post.image_url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" />
            <div className="absolute inset-0 bg-[var(--flux-overlay)] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-6 text-white font-semibold">
              <div className="flex items-center space-x-1">
                <Heart size={20} fill="currentColor" />
                <span>{post.likes_count > 1000 ? (post.likes_count/1000).toFixed(1)+'k' : post.likes_count}</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="fill-current">
                   <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09M12 5.09V21.35" />
                      <path d="M12 5.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35" />
                    </svg>
                </div>
                <span>{post.dislikes_count > 1000 ? (post.dislikes_count/1000).toFixed(1)+'k' : post.dislikes_count}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
