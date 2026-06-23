import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Home, Search, PlusSquare, Bell, User, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';

const Navbar = () => {
  const { user } = useAuth();

  const navItems = [
    { to: '/', icon: <Home size={24} />, label: 'Feed' },
    { to: '/explore', icon: <Search size={24} />, label: 'Explore' },
    { to: '/create', icon: <PlusSquare size={24} />, label: 'Create' },
    { to: '/notifications', icon: <Bell size={24} />, label: 'Notifications' },
    { to: '/profile', icon: <User size={24} />, label: 'Profile' },
  ];

  return (
    <>
      {/* Top Nav for Mobile/Tablet & Main Logo for Desktop */}
      <nav className="fixed top-0 left-0 right-0 bg-[var(--flux-bg-surface)] border-b border-[var(--flux-border-primary)] z-50 h-16">
        <div className="max-w-screen-xl mx-auto px-4 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Flux" className="w-8 h-8" />
            <span className="text-xl font-bold bg-gradient-to-r from-[var(--flux-brand-primary)] to-[var(--flux-brand-secondary)] bg-clip-text text-transparent hidden sm:block">
              Flux
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            <button className="text-[var(--flux-text-secondary)] hover:text-[var(--flux-text-primary)] relative">
              <Bell size={24} />
              <span className="absolute -top-1 -right-1 bg-[var(--flux-brand-secondary)] w-2 h-2 rounded-full shadow-[0_0_8px_var(--flux-brand-secondary)]"></span>
            </button>
            <button className="text-[var(--flux-text-secondary)] hover:text-[var(--flux-text-primary)]">
              <Send size={24} />
            </button>
            {!user && (
              <Link to="/login" className="flux-button-primary py-1.5 px-4 text-sm">
                Join
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Bottom Nav for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[var(--flux-bg-surface)] border-t border-[var(--flux-border-primary)] z-50 md:hidden h-16">
        <div className="flex items-center justify-around h-full">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center p-2 transition-colors ${
                  isActive ? 'text-[var(--flux-brand-primary)]' : 'text-[var(--flux-text-secondary)]'
                }`
              }
            >
              {item.icon}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Sidebar Nav for Desktop (Optional addition later if needed) */}
    </>
  );
};

export default Navbar;
