import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  PieChart,
  Store,
  Users,
  TrendingUp,
  Bell,
  DollarSign,
  FileText,
  ShieldAlert,
  Settings,
  LogOut
} from 'lucide-react';

const MainLayout = ({ children }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/portfolio', label: 'Portfolio', icon: PieChart },
    { to: '/marketplace', label: 'Marketplace', icon: Store },
    { to: '/family-office', label: 'Family Office', icon: Users },
    { to: '/investments', label: 'Investments', icon: TrendingUp },
    { to: '/capital-calls', label: 'Capital Calls', icon: Bell },
    { to: '/transactions', label: 'Transactions', icon: DollarSign },
    { to: '/cash-flow', label: 'Cash Flow', icon: TrendingUp },
    { to: '/reports', label: 'Reports', icon: FileText },
    { to: '/risk', label: 'Risk', icon: ShieldAlert },
    { to: '/notifications', label: 'Notifications', icon: Bell },
    { to: '/profile', label: 'Profile', icon: Users },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-dark">
      <aside className="w-64 bg-navy-blue border-r border-gray-800">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gold">Meridian Wealth</h1>
        </div>
        <nav className="px-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.to ? 'bg-gold/20 text-gold' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
          <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white w-full">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
