import React, { useState } from 'react';
import {
  Activity,
  BarChart2,
  Bell,
  Bookmark,
  ChevronDown,
  Compass,
  FileText,
  GitCompare,
  Handshake,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareHeart,
  Search,
  Settings,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AppNotification, AppRoute, UserAccount } from '../../types/kol';
import { FindMyKOLLogo } from '../common/KoalaMascot';

interface AppShellProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  user: UserAccount;
  onLogout: () => void;
  onQuickSearch: (query: string) => void;
  shortlistCount: number;
  compareCount: number;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  children: React.ReactNode;
}

interface NavItem {
  id: AppRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeRoute,
  onNavigate,
  user,
  onLogout,
  onQuickSearch,
  shortlistCount,
  compareCount,
  notifications,
  onMarkAllRead,
  children,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [topSearch, setTopSearch] = useState('');

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'discovery', label: 'KOL Discovery', icon: Compass },
    { id: 'performance', label: 'Performance Analytics', icon: BarChart2 },
    { id: 'credibility', label: 'Credibility Check', icon: ShieldCheck },
    { id: 'sentiment', label: 'Sentiment Analysis', icon: MessageSquareHeart },
    { id: 'fake-audience', label: 'Fake Audience Detection', icon: ShieldAlert },
    {
      id: 'matching',
      label: 'KOL Matching & Comparison',
      icon: GitCompare,
      badge: compareCount > 0 ? compareCount : undefined,
    },
    {
      id: 'shortlist',
      label: 'My Shortlist',
      icon: Bookmark,
      badge: shortlistCount > 0 ? shortlistCount : undefined,
    },
    { id: 'collaboration', label: 'Collaboration Management', icon: Handshake },
    { id: 'monitoring', label: 'Campaign Monitoring', icon: Activity },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const initials = user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const handleTopSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(topSearch);
    setTopSearch('');
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#223D32] text-white">
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            onNavigate('dashboard');
            setDrawerOpen(false);
          }}
          className="cursor-pointer text-left"
        >
          <FindMyKOLLogo variant="light" size="sm" />
        </button>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-white/75 hover:text-white cursor-pointer"
          aria-label="Close Sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeRoute === item.id ||
            (item.id === 'discovery' && activeRoute === 'profile');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                setDrawerOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-150 cursor-pointer text-left ${
                isActive
                  ? 'bg-[#315C35] text-white shadow-sm'
                  : 'text-[#E6EDDC]/80 hover:bg-white/8 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span className="font-mono-tabular text-[11px] px-1.5 py-0.5 rounded-md bg-white/15 text-white shrink-0">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-[#E6EDDC]/80 hover:bg-white/8 hover:text-white transition-colors cursor-pointer"
        >
          <Home className="w-4 h-4 shrink-0" />
          <span>Public Landing Page</span>
        </button>
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-[#F1C5B8] hover:bg-white/8 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F7F0] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#A5B68C]/25 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Navigation"
              className="lg:hidden p-2 rounded-xl text-[#223D32] hover:bg-[#E6EDDC] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <form onSubmit={handleTopSearchSubmit} className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6F874B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={topSearch}
                onChange={(e) => setTopSearch(e.target.value)}
                placeholder="Quick search KOL name, @username, or country..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-sm text-[#263329] focus:outline-none focus:border-[#315C35]"
              />
            </form>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setAccountMenuOpen(false);
                }}
                aria-label="Notifications"
                className="relative p-2.5 rounded-xl bg-[#F7F7F0] hover:bg-[#E6EDDC] text-[#223D32] transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#315C35] text-white text-[10px] font-mono-tabular flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#A5B68C]/35 p-4 z-50">
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#E6EDDC]">
                    <span className="font-display font-bold text-sm text-[#223D32]">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-xs font-medium text-[#315C35] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-[#E6EDDC]">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-[#263329]/65 py-4 text-center">
                        No notifications yet.
                      </p>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className="py-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-[#223D32]">{n.title}</p>
                            <span className="text-[11px] text-[#6F874B]">{n.time}</span>
                          </div>
                          <p className="text-xs text-[#263329]/75 mt-0.5">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Account Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAccountMenuOpen(!accountMenuOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl hover:bg-[#F7F7F0] transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[#315C35] text-white text-xs font-bold flex items-center justify-center">
                  {initials || 'FK'}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-[#223D32] leading-tight max-w-32 truncate">
                    {user.fullName}
                  </p>
                  <p className="text-[11px] text-[#6F874B] leading-tight max-w-32 truncate">
                    {user.role}
                  </p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#6F874B]" />
              </button>

              {accountMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#A5B68C]/35 p-2 z-50">
                  <div className="px-3 py-2 border-b border-[#E6EDDC] mb-1">
                    <p className="text-xs font-semibold text-[#223D32] truncate">{user.fullName}</p>
                    <p className="text-[11px] text-[#263329]/65 truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('settings');
                      setAccountMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#263329] hover:bg-[#E6EDDC]/60 cursor-pointer"
                  >
                    Account Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('landing');
                      setAccountMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#263329] hover:bg-[#E6EDDC]/60 cursor-pointer"
                  >
                    Back to Landing Page
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#B85D43] hover:bg-[#B85D43]/10 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
