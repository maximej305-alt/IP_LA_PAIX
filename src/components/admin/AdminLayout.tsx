import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  FileSpreadsheet, 
  Megaphone, 
  BookOpen, 
  Calendar, 
  FileText, 
  Image as ImageIcon, 
  Bell, 
  Settings, 
  LogOut, 
  Globe, 
  GraduationCap, 
  Layers, 
  ShieldCheck,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import { AdminUser } from '../../types';

interface AdminLayoutProps {
  currentUser: AdminUser;
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  onLogout: () => void;
  onBackToSite: () => void;
  onOpenDocsSpec: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentUser,
  activeTab,
  onSelectTab,
  onLogout,
  onBackToSite,
  onOpenDocsSpec,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de Bord', icon: LayoutDashboard },
    { id: 'results', label: 'Bulletins & Excel', icon: FileSpreadsheet, badge: 'On-Demand' },
    { id: 'announcements', label: 'Communiqués Flash', icon: Megaphone },
    { id: 'news', label: 'Articles & News', icon: BookOpen },
    { id: 'events', label: 'Événements & Agenda', icon: Calendar },
    { id: 'documents', label: 'Documents & Règlements', icon: FileText },
    { id: 'gallery', label: 'Galerie Photos', icon: ImageIcon },
    { id: 'notifications', label: 'Push & Carillons', icon: Bell },
    { id: 'settings', label: 'Paramètres IPP', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row font-sans antialiased text-slate-800">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-[#1A365D] text-white border-r border-slate-700/60 shrink-0 select-none">
        {/* Brand */}
        <div className="p-5 border-b border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded bg-[#F27D26] text-white flex flex-col items-center justify-center font-black">
              <GraduationCap className="w-5 h-5 text-white" />
              <span className="text-[7px] leading-none tracking-widest font-black">IPP</span>
            </div>
            <div>
              <h1 className="font-black text-sm tracking-tight text-white leading-tight">
                IPP Admin
              </h1>
              <p className="text-[10px] text-[#F27D26] font-bold uppercase tracking-wider">
                V1 • 0 FCFA PROTOTYPE
              </p>
            </div>
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F27D26] text-white shadow-2xs'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[9px] font-black px-1.5 py-0.2 rounded ${
                    isActive ? 'bg-slate-900 text-white' : 'bg-slate-800 text-[#F27D26]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Spec Docs Shortcut & User card */}
        <div className="p-3 border-t border-slate-700/60 space-y-2">
          <button
            onClick={onOpenDocsSpec}
            className="w-full py-2 px-3 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center space-x-2 transition-colors cursor-pointer border border-slate-700"
          >
            <Layers className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Architecture 0 FCFA</span>
          </button>

          <div className="p-3 rounded bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="text-xs font-bold text-white truncate block">{currentUser.name}</span>
              </div>
              <span className="text-[10px] text-slate-400 block">{currentUser.role === 'ADMIN' ? 'Admin Principal' : 'Éditeur'}</span>
            </div>

            <button
              onClick={onLogout}
              className="p-1.5 text-slate-400 hover:text-red-400 rounded hover:bg-slate-800 transition-colors cursor-pointer"
              title="Se déconnecter"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded bg-slate-100 text-slate-700 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <span className="text-xs font-bold text-slate-500 hidden sm:inline-block">
              Portail d'Administration Institutionnelle
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onBackToSite}
              className="px-3.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-[#1A365D] text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Voir le Site Public</span>
            </button>
          </div>
        </header>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A365D] text-white p-4 space-y-1 border-b border-slate-800">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-xs font-bold ${
                  activeTab === item.id ? 'bg-[#F27D26] text-white' : 'text-slate-300'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
            <button
              onClick={onLogout}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded text-xs font-bold text-red-400 mt-2 pt-2 border-t border-slate-800"
            >
              <LogOut className="w-4 h-4" />
              <span>Déconnexion</span>
            </button>
          </div>
        )}

        {/* Main Content View */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
