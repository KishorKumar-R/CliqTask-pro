import React, { useState, useEffect } from 'react';
import { Heart, HeartCrack, UserPlus, MessageCircle } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Notifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const tabs = ['All', 'Comments', 'Mentions', 'Feedback'];

  useEffect(() => {
    if (user) {
      fetchNotifications();
    } else {
      setLoading(false);
      // Fallback mock if not logged in for preview
      setNotifications([
        { id: 1, type: 'follow', user: 'nature_geek', time: '2m', action: 'started following you' },
        { id: 2, type: 'like', user: 'alex_wanderer', time: '15m', action: 'liked your post', preview: 'https://images.unsplash.com/photo-1500000000000?w=100&auto=format&fit=crop' },
        { id: 3, type: 'dislike', user: 'critic_eye', time: '1h', action: 'provided feedback (disliked) on your post', preview: 'https://images.unsplash.com/photo-1500000000000?w=100&auto=format&fit=crop' },
        { id: 4, type: 'comment', user: 'travel_bug', time: '3h', action: 'commented: "Stunning contrast here!"', preview: 'https://images.unsplash.com/photo-1500000000000?w=100&auto=format&fit=crop' },
      ]);
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications');
      setNotifications(response.data);
    } catch (err) {
      console.error(err);
      // Stay with default or mock
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-[var(--flux-text-secondary)]">Loading updates...</div>;

  return (
    <div className="max-w-[600px] mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold text-[var(--flux-text-primary)] mb-6 ml-1 font-sans tracking-tight">Notifications</h1>
      
      <div className="flex space-x-6 border-b border-[var(--flux-border-primary)] mb-6">
        {tabs.map((tab, i) => (
          <button 
            key={tab} 
            className={`pb-4 px-1 text-[11px] font-bold uppercase tracking-widest transition-all ${
              i === 0 
                ? 'text-[var(--flux-brand-secondary)] border-b-2 border-[var(--flux-brand-secondary)]' 
                : 'text-[var(--flux-text-muted)] hover:text-[var(--flux-text-secondary)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <div key={notif.id} className="flex items-center justify-between p-4 hover:bg-[var(--flux-bg-surface-secondary)] rounded-xl transition-all group cursor-pointer border border-transparent hover:border-[var(--flux-border-primary)]">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-[var(--flux-border-secondary)] to-transparent">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${notif.user}&background=1e263c&color=fff&size=100`} 
                      className="w-full h-full rounded-full object-cover border-2 border-[var(--flux-bg-page)]"
                      alt=""
                    />
                  </div>
                  <div className={`absolute -bottom-1 -right-1 p-1 rounded-full border-2 border-[var(--flux-bg-page)] shadow-lg ${
                    notif.type === 'like' ? 'bg-[var(--flux-like)]' :
                    notif.type === 'dislike' ? 'bg-[var(--flux-dislike)]' :
                    notif.type === 'follow' ? 'bg-[var(--flux-brand-primary)]' : 'bg-[var(--flux-brand-secondary)]'
                  }`}>
                    {notif.type === 'like' && <Heart size={10} className="text-white fill-current" />}
                    {notif.type === 'dislike' && <div className="text-white"><svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09M12 5.09V21.35" /><path d="M12 5.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35" /></svg></div>}
                    {notif.type === 'follow' && <UserPlus size={10} className="text-white" />}
                    {notif.type === 'comment' && <MessageCircle size={10} className="text-white fill-current" />}
                  </div>
                </div>
                
                <div className="flex-1">
                  <p className="text-sm text-[var(--flux-text-secondary)] leading-tight">
                    <span className="font-bold text-[var(--flux-text-primary)]">@{notif.user}</span> {notif.action}
                    <span className="ml-2 text-[var(--flux-text-muted)] text-[10px] font-bold uppercase tracking-wider">{notif.time}</span>
                  </p>
                </div>
              </div>

              {notif.preview ? (
                <div className="w-12 h-12 rounded-lg overflow-hidden border border-[var(--flux-border-primary)] shadow-sm">
                   <img src={notif.preview} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
                </div>
              ) : (
                <button className="bg-[var(--flux-bg-surface-secondary)] text-[var(--flux-text-primary)] text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-[var(--flux-border-primary)] hover:bg-[var(--flux-brand-primary)] hover:border-[var(--flux-brand-primary)] transition-all">
                  Follow
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-20">
            <p className="text-[var(--flux-text-muted)] font-medium">No new notifications</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
