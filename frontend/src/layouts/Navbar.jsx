import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Menu, LogOut, Settings, User, Search, Plus, Command, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import UserAvatar from '../components/UserAvatar';
import { useTheme } from '../hooks/useCustomHooks';
import NotificationBell from '../components/common/NotificationBell';

const Navbar = React.memo(({ user, onMenuClick, onLogout }) => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  const commands = useMemo(() => [
    { label: 'Overview', detail: 'Your dashboard', to: '/dashboard' },
    { label: 'Coding Profiles', detail: 'Connected platforms', to: '/platforms' },
    { label: 'Contests', detail: 'Browse competitions', to: '/contests' },
    { label: 'DSA Sheets', detail: 'Practice plans', to: '/sheets' },
    { label: 'DSA Pattern Guide', detail: 'Learning topics', to: '/dsa-guide' },
    { label: 'Daily Challenge', detail: 'Solve today', to: '/daily-challenge' },
    { label: 'Leaderboard', detail: 'Global rankings', to: '/leaderboard' },
    { label: 'Society Rooms', detail: 'Community', to: '/societies' },
    { label: 'AI Interview', detail: 'Practice interview', to: '/ai-interview' },
    { label: 'AI Voice Interview', detail: 'Voice practice', to: '/ai-voice-interview' },
    { label: 'Settings', detail: 'Account preferences', to: '/settings' },
  ], []);

  const breadcrumbs = useMemo(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    if (!parts.length) return ['Xorbit', 'Overview'];
    const label = commands.find(item => item.to === location.pathname)?.label
      || parts[parts.length - 1].replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
    return ['Xorbit', label];
  }, [location.pathname, commands]);

  const filteredCommands = commands.filter(item =>
    `${item.label} ${item.detail}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen(true);
        setTimeout(() => searchRef.current?.focus(), 50);
      }
      if (event.key === 'Escape') setCommandOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const runCommand = (to) => {
    navigate(to);
    setCommandOpen(false);
    setSearchQuery('');
  };

  return (
    <nav className="dashboard-topbar sticky top-0 z-30 transition-colors">
      <div className="flex min-h-[58px] items-center justify-between gap-4 px-3 py-2.5 sm:px-6">
        {/* Left Section */}
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            title="Toggle sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="dashboard-breadcrumbs hidden items-center gap-2 text-xs md:flex">
            {breadcrumbs.map((part, index) => (
              <React.Fragment key={`${part}-${index}`}>
                {index > 0 && <span className="text-[#3f3f46]">/</span>}
                <span className={index === breadcrumbs.length - 1 ? 'text-[#e4e4e7]' : 'text-[#71717a]'}>{part}</span>
              </React.Fragment>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="dashboard-search hidden max-w-[480px] flex-1 items-center gap-2.5 md:flex"
          >
            <Search className="h-4 w-4 shrink-0 text-gray-500" />
            <span className="min-w-0 flex-1 text-left text-xs text-[#71717a]">Search...</span>
            <kbd className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-gray-500">Ctrl K</kbd>
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/contests')}
            className="dashboard-quick-action hidden items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold sm:flex"
            title="Quick action"
          >
            <Plus className="h-4 w-4" />
            Quick action
          </button>
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a.75.75 0 01.743.648L10.75 2.75V4a.75.75 0 01-1.493.102L9.25 4V2.75A.75.75 0 0110 2zM10 16a.75.75 0 01.743.648L10.75 16.75V18a.75.75 0 01-1.493.102L9.25 18v-1.25A.75.75 0 0110 16zM4.222 4.222a.75.75 0 011.06 0l.884.884a.75.75 0 11-1.06 1.06l-.884-.884a.75.75 0 010-1.06zM14.834 14.834a.75.75 0 011.06 0l.884.884a.75.75 0 11-1.06 1.06l-.884-.884a.75.75 0 010-1.06zM2 10a.75.75 0 01.648-.743L2.75 9.25H4a.75.75 0 01.102 1.493L4 10.75H2.75A.75.75 0 012 10zM16 10a.75.75 0 01.648-.743L16.75 9.25H18a.75.75 0 01.102 1.493L18 10.75h-1.25A.75.75 0 0116 10zM4.222 15.778a.75.75 0 010 1.06l-.884.884a.75.75 0 11-1.06-1.06l.884-.884a.75.75 0 011.06 0zM15.778 5.166a.75.75 0 010 1.06l-.884.884a.75.75 0 11-1.06-1.06l.884-.884a.75.75 0 011.06 0z"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707 8 8 0 1017.293 13.293z"/></svg>
            )}
          </button>

          {/* Notification Bell */}
          <NotificationBell />

          {/* User Menu */}
          <div className="flex items-center gap-2 border-l border-white/10 pl-2 sm:gap-3 sm:pl-3">
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2"
              >
                <UserAvatar user={user} size="md" showName responsiveName />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#1a1a2e] border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden">
                  <button
                    onClick={() => {
                      navigate('/dashboard');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-3 hover:bg-gray-100 dark:hover:bg-[#16161f] text-left flex items-center gap-3"
                  >
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-900 dark:text-white">Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      navigate('/settings');
                      setShowProfileMenu(false);
                    }}
                    className="w-full px-4 py-3 hover:bg-gray-100 dark:hover:bg-[#16161f] text-left flex items-center gap-3"
                  >
                    <Settings className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-900 dark:text-white">Settings</span>
                  </button>
                  <div className="border-t border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => {
                        onLogout();
                        setShowProfileMenu(false);
                      }}
                      className="w-full px-4 py-3 hover:bg-gray-100 dark:hover:bg-[#16161f] text-left flex items-center gap-3"
                    >
                      <LogOut className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-600 dark:text-red-400">Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {commandOpen && (
        <div className="dashboard-command-backdrop" role="presentation" onMouseDown={() => setCommandOpen(false)}>
          <div className="dashboard-command-palette" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={event => event.stopPropagation()}>
            <div className="dashboard-command-input">
              <Search className="h-4 w-4" />
              <input
                ref={searchRef}
                value={searchQuery}
                onChange={event => setSearchQuery(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter' && filteredCommands[0]) runCommand(filteredCommands[0].to);
                }}
                placeholder="Search pages..."
                aria-label="Search pages"
              />
              <button type="button" onClick={() => setCommandOpen(false)} aria-label="Close command palette"><X className="h-4 w-4" /></button>
            </div>
            <div className="dashboard-command-results">
              {filteredCommands.length ? filteredCommands.map(item => (
                <button key={item.to} type="button" onClick={() => runCommand(item.to)}>
                  <span><Command className="h-4 w-4" /></span>
                  <div><strong>{item.label}</strong><small>{item.detail}</small></div>
                  <kbd>Enter</kbd>
                </button>
              )) : <div className="dashboard-command-empty">No matching pages</div>}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
});

export default Navbar;
