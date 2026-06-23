import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Image as ImageIcon, X, ChevronRight, Info } from 'lucide-react';
import api from '../services/api';

const CreatePost = () => {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [allowLikes, setAllowLikes] = useState(true);
  const [allowDislikes, setAllowDislikes] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageUrl) {
      setError('Please provide an image URL');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await api.post('/posts', { 
        image_url: imageUrl, 
        caption,
        allow_likes: allowLikes,
        allow_dislikes: allowDislikes
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[600px] mx-auto py-8 px-4 pb-24 md:pb-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-[var(--flux-text-primary)]">New Post</h1>
        <button 
          onClick={handleSubmit}
          disabled={loading || !imageUrl}
          className={`text-[var(--flux-brand-secondary)] font-bold text-sm uppercase tracking-widest hover:brightness-125 transition-all ${loading || !imageUrl ? 'opacity-50 grayscale' : ''}`}
        >
          {loading ? 'Posting...' : 'Share'}
        </button>
      </div>
      
      <div className="space-y-6">
        {/* Media Selector */}
        <div className="flux-card overflow-hidden">
          <div className="aspect-square bg-[var(--flux-bg-page)] flex flex-col items-center justify-center relative group">
            {imageUrl ? (
              <>
                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white p-2 rounded-full hover:bg-black/80 transition-all shadow-xl"
                >
                  <X size={20} />
                </button>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center">
                <div className="bg-[var(--flux-bg-surface-secondary)] text-[var(--flux-brand-primary)] p-6 rounded-full mb-6 shadow-inner">
                  <ImageIcon size={48} />
                </div>
                <h3 className="text-[var(--flux-text-primary)] font-semibold mb-2 text-lg">Add high-quality media</h3>
                <p className="text-[var(--flux-text-secondary)] text-sm mb-8 max-w-[240px]">
                  Flux is visually driven. Use striking imagery for better feedback.
                </p>
                <div className="w-full max-w-sm">
                  <input 
                    type="text" 
                    className="flux-input w-full text-center"
                    placeholder="Paste public image URL here..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 border-t border-[var(--flux-border-primary)]">
            <textarea 
              className="w-full bg-transparent border-none text-[var(--flux-text-primary)] placeholder-[var(--flux-text-muted)] focus:ring-0 outline-none h-24 resize-none text-base leading-relaxed"
              placeholder="Write an honest caption... Use #hashtags to reach more people."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          </div>
        </div>

        {/* Options */}
        <div className="flux-card divide-y divide-[var(--flux-border-primary)]">
          <div className="p-4 flex items-center justify-between group cursor-pointer hover:bg-[var(--flux-bg-surface-secondary)] transition-colors">
            <span className="text-sm font-medium text-[var(--flux-text-secondary)] group-hover:text-[var(--flux-text-primary)]">Tag People</span>
            <ChevronRight size={18} className="text-[var(--flux-text-muted)]" />
          </div>
          <div className="p-4 flex items-center justify-between group cursor-pointer hover:bg-[var(--flux-bg-surface-secondary)] transition-colors">
            <span className="text-sm font-medium text-[var(--flux-text-secondary)] group-hover:text-[var(--flux-text-primary)]">Add Location</span>
            <ChevronRight size={18} className="text-[var(--flux-text-muted)]" />
          </div>
        </div>

        {/* Creator Engagement Toggles */}
        <div className="space-y-4">
           <div className="flex items-center space-x-2 text-[var(--flux-text-muted)] mb-2 ml-1">
             <Info size={14} />
             <span className="text-[10px] uppercase font-bold tracking-widest">Creator Controls</span>
           </div>

           <div className="flux-card p-4 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-[var(--flux-text-primary)] mb-0.5">Allow Likes</h4>
                  <p className="text-[var(--flux-text-muted)] text-[11px]">Standard positive affirmation metrics.</p>
                </div>
                <button 
                  onClick={() => setAllowLikes(!allowLikes)}
                  className={`w-12 h-6 rounded-full transition-all duration-300 relative ${allowLikes ? 'bg-[var(--flux-brand-primary)] shadow-[0_0_10px_var(--flux-brand-primary)]' : 'bg-[var(--flux-bg-surface-tertiary)]'}`}
                >
                  <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${allowLikes ? 'translate-x-6' : ''}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-[var(--flux-text-primary)] mb-0.5">Allow Balanced Feedback</h4>
                  <p className="text-[var(--flux-text-muted)] text-[11px]">Enable the non-anonymous dislike button.</p>
                </div>
                <button 
                  onClick={() => setAllowDislikes(!allowDislikes)}
                  className={`w-12 h-6 rounded-full transition-all duration-300 relative ${allowDislikes ? 'bg-[var(--flux-brand-secondary)] shadow-[0_0_10px_var(--flux-brand-secondary)]' : 'bg-[var(--flux-bg-surface-tertiary)]'}`}
                >
                  <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${allowDislikes ? 'translate-x-6' : ''}`} />
                </button>
              </div>
           </div>
        </div>

        {error && (
          <div className="p-3 bg-[var(--flux-dislike-bg)] border border-[var(--flux-dislike-border)] rounded-lg text-[var(--flux-dislike)] text-xs text-center font-medium">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatePost;
