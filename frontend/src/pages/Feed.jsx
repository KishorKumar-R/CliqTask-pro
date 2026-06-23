import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import api from '../services/api';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFeed();
  }, []);

  const fetchFeed = async () => {
    setLoading(true);
    try {
      const response = await api.get('/feed');
      // Backend should return an array of posts
      setPosts(response.data);
    } catch (err) {
      console.error('Error fetching feed:', err);
      setError('Failed to load feed. Displaying preview content.');
      // Mock data if API is not fully ready or failing
      setPosts([
        {
          id: 1,
          username: 'alex_wanderer',
          location: 'Kyoto, Japan',
          image_url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop',
          caption: 'Watching the sunrise over the golden pavilion. Pure serenity. #Kyoto #Travel',
          likes_count: 148500,
          dislikes_count: 6200,
          comments_count: 1240,
          user_liked: false,
          user_disliked: false
        },
        {
          id: 2,
          username: 'minimalist_arch',
          location: 'Berlin, Germany',
          image_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop',
          caption: 'Steel and Glass. The language of modern cities.',
          likes_count: 856,
          dislikes_count: 142,
          comments_count: 84,
          user_liked: true,
          user_disliked: false
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-12 h-12 border-4 border-[var(--flux-brand-primary)] border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-[var(--flux-text-secondary)] font-medium">Curating your feed...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[600px] mx-auto py-6">
      {error && (
        <div className="mb-6 p-4 bg-[var(--flux-dislike-bg)] border border-[var(--flux-dislike-border)] rounded-lg text-[var(--flux-dislike)] text-sm">
          {error}
        </div>
      )}
      
      <div className="space-y-2">
        {posts.length > 0 ? (
          posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="text-center py-20 text-[var(--flux-text-secondary)]">
            <p className="text-lg font-semibold">No posts yet</p>
            <p className="text-sm">Follow some people to see their thoughts.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
