import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PieChart, Users, Briefcase, FileText, Settings } from 'lucide-react';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Briefcase, label: 'Deal Flow', path: '/deals' },
  { icon: PieChart, label: 'Portfolio', path: '/portfolio' },
  { icon: Users, label: 'Investors', path: '/investors' },
  { icon: FileText, label: 'Reports', path: '/reports' },
];

export function Sidebar() {
  return (
    <div className="w-64 bg-card border-r border-border h-screen flex flex-col sticky top-0">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-primary flex items-center gap-2">
          <span className="bg-primary/10 p-1 rounded">PE</span>
          Fund Manager
        </h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`
            }
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
          <Settings size={20} />
          Settings
        </button>
      </div>
    </div>
  );
}
