import { 
  Home, Users, Calendar, FileText, Clock, 
  Briefcase, Music, Settings, LogOut, ChevronDown,
  TrendingUp, Video, Edit3,
  Headphones, Radio, Building
} from 'lucide-react';
import { useAuth } from '../lib/auth-context';
import { useState } from 'react';
import type { UserRole } from '../lib/types';

interface MenuItem {
  icon: any;
  label: string;
  href: string;
  roles?: UserRole[];
  submenu?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { icon: Home, label: 'Dashboard', href: '#dashboard' },
  {
    icon: Users,
    label: 'Karyawan',
    href: '#employees',
    roles: ['HR', 'HR Manager', 'Program Manager'],
    submenu: [
      { icon: Users, label: 'Daftar Karyawan', href: '#employees/list' },
      { icon: Users, label: 'Tambah Karyawan', href: '#employees/add' },
    ],
  },
  {
    icon: FileText,
    label: 'Cuti',
    href: '#leave',
    submenu: [
      { icon: FileText, label: 'Pengajuan Cuti', href: '#leave/request' },
      { icon: FileText, label: 'Persetujuan Cuti', href: '#leave/approval', roles: ['HR', 'HR Manager', 'Program Manager'] },
      { icon: FileText, label: 'Jatah Cuti', href: '#leave/quota', roles: ['HR', 'HR Manager'] },
    ],
  },
  {
    icon: Clock,
    label: 'Absensi',
    href: '#attendance',
    submenu: [
      { icon: Clock, label: 'Absensi Kantor', href: '#attendance/office' },
      { icon: Clock, label: 'Renungan Pagi', href: '#attendance/reflection' },
    ],
  },
  { icon: Calendar, label: 'Kalender', href: '#calendar', roles: ['HR', 'HR Manager'] },
  {
    icon: Briefcase,
    label: 'Program',
    href: '#programs',
    roles: ['Program Manager', 'Manager Program', 'Producer', 'Kreatif', 'Design Grafis', 'Promosi', 'Produksi', 'Editor'],
    submenu: [
      { icon: Video, label: 'Daftar Program', href: '#programs/list' },
      { icon: TrendingUp, label: 'Progress', href: '#programs/progress' },
      { icon: Users, label: 'Tim', href: '#programs/team' },
    ],
  },
  {
    icon: Music,
    label: 'Musik',
    href: '#music',
    roles: ['Music Arranger', 'Creative', 'Production', 'Broadcasting Manager'],
    submenu: [
      { icon: Headphones, label: 'Arrangement', href: '#music/arrangement' },
      { icon: Edit3, label: 'Production', href: '#music/production' },
      { icon: Radio, label: 'Broadcasting', href: '#music/broadcasting' },
    ],
  },
  {
    icon: Building,
    label: 'General Affairs',
    href: '#ga',
    roles: ['General Affairs', 'HR Manager'],
    submenu: [
      { icon: Building, label: 'Dashboard GA', href: '#ga/dashboard' },
      { icon: Clock, label: 'Monitoring Absensi', href: '#ga/attendance' },
      { icon: Video, label: 'Zoom Links', href: '#ga/zoom' },
    ],
  },
  { icon: Settings, label: 'Pengaturan', href: '#settings', roles: ['HR Manager', 'Admin'] },
];

export function Sidebar({ currentPage, onNavigate }: { currentPage: string; onNavigate: (page: string) => void }) {
  const { user, logout } = useAuth();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const toggleMenu = (label: string) => {
    setExpandedMenus(prev => (prev.includes(label) ? prev.filter(x => x !== label) : [...prev, label]));
  };

  const hasAccess = (item: MenuItem) => {
    if (!item.roles || item.roles.length === 0) return true;
    return user && item.roles.includes(user.role);
  };

  const handleNavigation = (href: string) => {
    onNavigate(href.replace('#', ''));
  };

  return (
    <div className="w-64 h-screen bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-white">Hope Channel</h2>
        <p className="text-slate-400 text-sm mt-1">Indonesia</p>
      </div>

      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
            <span>{user?.fullName.charAt(0) || 'U'}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate">{user?.fullName || 'User'}</p>
            <p className="text-xs text-slate-400 truncate">{user?.role || 'Staff'}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            if (!hasAccess(item)) return null;
            const Icon = item.icon;
            const isExpanded = expandedMenus.includes(item.label);
            const hasSubmenu = item.submenu && item.submenu.length > 0;

            return (
              <li key={item.label}>
                <button
                  onClick={() => {
                    if (hasSubmenu) toggleMenu(item.label);
                    else handleNavigation(item.href);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg transition-colors ${
                    currentPage === item.href.replace('#', '') ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  {hasSubmenu && (
                    <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  )}
                </button>

                {hasSubmenu && isExpanded && (
                  <ul className="mt-1 ml-6 space-y-1">
                    {item.submenu?.map((subitem) => {
                      if (!hasAccess(subitem)) return null;
                      const SubIcon = subitem.icon;
                      return (
                        <li key={subitem.label}>
                          <button
                            onClick={() => handleNavigation(subitem.href)}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                              currentPage === subitem.href.replace('#', '')
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                          >
                            <SubIcon className="h-4 w-4" />
                            <span>{subitem.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors">
          <LogOut className="h-5 w-5" />
          <span className="text-sm">Keluar</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
