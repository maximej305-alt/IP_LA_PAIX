import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Menu, 
  X, 
  ShieldCheck, 
  Phone, 
  FileSpreadsheet, 
  Volume2, 
  VolumeX,
  FileText, 
  Image as ImageIcon, 
  MapPin,
  Clock,
  Layers,
  ChevronDown,
  Sparkles,
  Calendar,
  BookOpen,
  Home,
  Megaphone,
  Newspaper,
  PhoneCall
} from 'lucide-react';
import { SchoolSettings, Announcement } from '../types';

interface HeaderProps {
  settings: SchoolSettings;
  urgentAnnouncements?: Announcement[];
  onNavigate: (sectionId: string) => void;
  activeSection?: string;
  onOpenNotifications: () => void;
  unreadNotificationsCount: number;
  onOpenAdmin: () => void;
  onOpenDocsSpec?: () => void;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  urgentAnnouncements = [],
  onNavigate,
  activeSection = 'accueil',
  onOpenNotifications,
  unreadNotificationsCount = 0,
  onOpenAdmin,
  onOpenDocsSpec,
  soundEnabled = true,
  onToggleSound,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const safeUrgentAnnouncements = Array.isArray(urgentAnnouncements) ? urgentAnnouncements : [];
  const activeAnnouncementsCount = safeUrgentAnnouncements.filter(a => a?.isActive).length;

  const mainNavItems = [
    { id: 'accueil', label: 'Accueil', icon: Home },
    { id: 'resultats', label: 'Notes & Bulletins', icon: FileSpreadsheet },
    { id: 'communiques', label: 'Communiqués', badge: activeAnnouncementsCount, icon: Megaphone },
    { id: 'notifications', label: 'Notifications', badge: unreadNotificationsCount, icon: Bell },
    { id: 'evenements', label: 'Agenda', icon: Calendar },
  ];

  const secondaryNavItems = [
    { id: 'actualites', label: 'Actualités', icon: Newspaper },
    { id: 'documents', label: 'Documents & Règlements', icon: FileText },
    { id: 'galerie', label: 'Galerie Photos', icon: ImageIcon },
    { id: 'contact', label: 'Contact & Campus', icon: PhoneCall },
    { id: 'presentation', label: 'Présentation & Filières', icon: BookOpen },
  ];

  const handleMobileNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0D1F36] text-white shadow-md select-none">
      
      {/* 1. TOP DESKTOP UTILITY BAR (Hidden on Mobile/Tablet to keep it clean) */}
      <div className="hidden lg:block bg-[#071322] text-slate-300 text-[11px] font-medium px-4 sm:px-6 border-b border-blue-950/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-8">
          
          {/* Left: Contact Info */}
          <div className="flex items-center space-x-4 text-slate-300">
            <div className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>{settings.address || 'Abidjan, Côte d\'Ivoire'}</span>
            </div>
            <span className="text-slate-600">•</span>
            <a 
              href={`tel:${settings.phonePrimary}`} 
              className="flex items-center space-x-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>{settings.phonePrimary}</span>
            </a>
            <span className="text-slate-600">•</span>
            <div className="flex items-center space-x-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>{settings.openingHours?.split('|')[0] || '07h30 - 17h30'}</span>
            </div>
          </div>

          {/* Right: Actions & Tools */}
          <div className="flex items-center space-x-3">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#1A365D] text-blue-200 border border-blue-400/20">
              Année {settings.academicYear || '2026-2027'}
            </span>

            {onOpenDocsSpec && (
              <button
                onClick={onOpenDocsSpec}
                id="header-top-btn-spec"
                className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors px-2 py-0.5 rounded hover:bg-white/5"
                title="Architecture 100% 0 FCFA"
              >
                <Layers className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Specs 0 FCFA</span>
              </button>
            )}

            {onToggleSound && (
              <button
                onClick={onToggleSound}
                id="header-top-btn-sound"
                className={`flex items-center space-x-1 px-2 py-0.5 rounded transition-colors text-[10px] font-semibold ${
                  soundEnabled 
                    ? 'text-emerald-300 bg-emerald-950/50 border border-emerald-500/30' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title={soundEnabled ? 'Sons activés' : 'Sons désactivés'}
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{soundEnabled ? 'Sons On' : 'Sons Off'}</span>
              </button>
            )}

            <button
              onClick={onOpenAdmin}
              id="header-top-btn-admin"
              className="flex items-center space-x-1 px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#F27D26] hover:bg-orange-600 text-white transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER BAR (Responsive & Mobile-Engineered) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          
          {/* Logo & Institution Name */}
          <div 
            onClick={() => onNavigate('accueil')}
            className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group shrink min-w-0 pr-1 sm:pr-2"
            id="header-brand"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#1A365D] text-white flex items-center justify-center font-black text-xs border border-blue-400/30 shadow-xs shrink-0 group-hover:bg-[#23487A] transition-colors">
              <span className="text-[#F27D26]">IPP</span>
            </div>

            <div className="flex flex-col min-w-0">
              <span className="text-xs sm:text-base font-extrabold text-white group-hover:text-[#F27D26] transition-colors leading-tight tracking-tight truncate">
                {settings.name}
              </span>
              <span className="text-[10px] text-blue-200 font-medium leading-none mt-0.5 hidden sm:block truncate">
                {settings.acronym} • Institut Polytechnique
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" id="desktop-main-navigation">
            {mainNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center whitespace-nowrap ${
                    isActive
                      ? 'text-white bg-[#1A365D] shadow-2xs border border-blue-400/30 font-extrabold'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-1.5 px-1.5 py-0.2 bg-[#F27D26] text-white text-[9px] font-black rounded-full leading-none">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                onBlur={() => setTimeout(() => setMoreDropdownOpen(false), 200)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-colors whitespace-nowrap ${
                  secondaryNavItems.some(i => i.id === activeSection)
                    ? 'text-white bg-[#1A365D] border border-blue-400/30'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-300 transition-transform ${moreDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreDropdownOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-[#0D1F36] rounded-xl shadow-xl border border-blue-900 py-1 z-50">
                  {secondaryNavItems.map((sec) => {
                    const SecIcon = sec.icon;
                    const isSecActive = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        onClick={() => {
                          onNavigate(sec.id);
                          setMoreDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center space-x-2 transition-colors whitespace-nowrap ${
                          isSecActive 
                            ? 'bg-[#1A365D] text-white font-bold' 
                            : 'text-slate-200 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <SecIcon className="w-3.5 h-3.5 text-[#F27D26]" />
                        <span>{sec.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
            
            {/* Primary Action Button: "Résultats" */}
            <button
              onClick={() => onNavigate('resultats')}
              id="header-btn-results-cta"
              className="flex items-center space-x-1 sm:space-x-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-[#F27D26] hover:bg-orange-600 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Résultats & Notes</span>
              <span className="sm:hidden">Notes</span>
            </button>

            {/* Notifications Bell - Shown exclusively on Desktop (as Mobile uses bottom dock) */}
            <button
              onClick={onOpenNotifications}
              id="btn-header-notifications"
              className="hidden lg:flex relative p-2 rounded-lg bg-[#1A365D] hover:bg-[#23487A] text-white border border-blue-800/40 transition-colors"
              title="Notifications"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-blue-100" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#F27D26] text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="btn-mobile-menu-toggle"
              className="lg:hidden p-1.5 sm:p-2 rounded-lg bg-[#1A365D] hover:bg-[#23487A] text-white transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MOBILE FULL NAVIGATION DRAWER (Optimized for Handheld Screens) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A192F] border-t border-blue-900 px-4 py-4 space-y-4 shadow-2xl animate-in slide-in-from-top-2 duration-150 max-h-[85vh] overflow-y-auto">
          
          {/* Top Info Banner on Mobile */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0D1F36] border border-blue-900/60 text-xs">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-300 font-medium">Année {settings.academicYear || '2026-2027'}</span>
            </div>
            <span className="text-[10px] font-bold text-[#F27D26] uppercase">Portail Officiel</span>
          </div>

          {/* Primary Mobile Touch Cards */}
          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => handleMobileNavClick('resultats')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#F27D26] to-orange-600 text-white font-bold text-sm shadow-md"
            >
              <div className="flex items-center space-x-2.5">
                <FileSpreadsheet className="w-5 h-5" />
                <div className="text-left">
                  <div className="leading-tight">Consulter Notes & Bulletins</div>
                  <div className="text-[11px] text-orange-100 font-normal">Recherche par matricule ou classe</div>
                </div>
              </div>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full font-extrabold">0 FCFA</span>
            </button>

            <button
              onClick={() => handleMobileNavClick('communiques')}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-[#1A365D] border border-blue-400/30 text-white font-bold text-sm"
            >
              <div className="flex items-center space-x-2.5">
                <Megaphone className="w-5 h-5 text-[#F27D26]" />
                <div className="text-left">
                  <div className="leading-tight">Communiqués de la Direction</div>
                  <div className="text-[11px] text-blue-200 font-normal">Notes de service & annonces officielles</div>
                </div>
              </div>
              {activeAnnouncementsCount > 0 && (
                <span className="bg-[#F27D26] text-white text-xs px-2 py-0.5 rounded-full font-black">
                  {activeAnnouncementsCount}
                </span>
              )}
            </button>
          </div>

          {/* Navigation Grid for Phone / Tablet */}
          <div className="grid grid-cols-2 gap-2">
            {mainNavItems.filter(i => i.id !== 'communiques').map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleMobileNavClick(item.id)}
                  className={`flex items-center space-x-2 p-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive 
                      ? 'bg-[#1A365D] text-white border border-blue-400/40' 
                      : 'text-slate-200 bg-[#0D1F36] hover:bg-[#1A365D]'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#F27D26] shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}

            {secondaryNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleMobileNavClick(item.id)}
                  className={`flex items-center space-x-2 p-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive 
                      ? 'bg-[#1A365D] text-white border border-blue-400/40' 
                      : 'text-slate-200 bg-[#0D1F36] hover:bg-[#1A365D]'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#F27D26] shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Secondary Utilities on Mobile */}
          <div className="pt-3 border-t border-blue-900/80 grid grid-cols-2 gap-2">
            {onToggleSound && (
              <button
                onClick={onToggleSound}
                className={`flex items-center justify-center space-x-1.5 p-2 rounded-xl text-xs font-medium ${
                  soundEnabled 
                    ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30' 
                    : 'bg-[#0D1F36] text-slate-400'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4" />}
                <span>{soundEnabled ? 'Sons On' : 'Sons Off'}</span>
              </button>
            )}

            {onOpenDocsSpec && (
              <button
                onClick={() => {
                  onOpenDocsSpec();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center space-x-1.5 p-2 rounded-xl bg-[#0D1F36] text-slate-300 text-xs font-medium hover:bg-[#1A365D]"
              >
                <Layers className="w-4 h-4 text-[#F27D26]" />
                <span>Specs 0 FCFA</span>
              </button>
            )}
          </div>

          {/* Admin Back-Office Button on Mobile */}
          <div className="pt-2">
            <button
              onClick={() => {
                onOpenAdmin();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-[#1A365D] hover:bg-[#23487A] text-white font-bold text-xs border border-blue-400/30 shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 text-[#F27D26]" />
              <span>Espace Administration Scolaire</span>
            </button>
          </div>

          {/* Quick Phone Call on Mobile */}
          <div className="text-center pt-1">
            <a 
              href={`tel:${settings.phonePrimary}`} 
              className="inline-flex items-center space-x-1.5 text-xs text-blue-200 hover:text-white"
            >
              <Phone className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Secrétariat : {settings.phonePrimary}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
