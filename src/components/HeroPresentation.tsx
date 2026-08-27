import React from 'react';
import { 
  Award, 
  Cpu, 
  Building2, 
  Zap, 
  TrendingUp, 
  CheckCircle2, 
  GraduationCap, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight, 
  FileSpreadsheet, 
  ArrowUpRight, 
  BookOpen, 
  MapPin, 
  Clock, 
  Megaphone, 
  Bell, 
  Calendar, 
  Newspaper, 
  FileText, 
  Image as ImageIcon, 
  PhoneCall, 
  Radio
} from 'lucide-react';
import { SchoolSettings, Announcement, ResultPublication } from '../types';

interface HeroPresentationProps {
  settings: SchoolSettings;
  announcements?: Announcement[];
  publications?: ResultPublication[];
  onNavigate: (pageId: string) => void;
}

export const HeroPresentation: React.FC<HeroPresentationProps> = ({
  settings,
  announcements = [],
  publications = [],
  onNavigate,
}) => {
  const safeAnnouncements = Array.isArray(announcements) ? announcements : [];
  const activeAnnouncements = safeAnnouncements.filter(a => a?.isActive);
  const urgentCount = activeAnnouncements.filter(a => a?.priority === 'urgent').length;

  const quickNavCards = [
    {
      id: 'resultats',
      title: 'Notes & Bulletins',
      desc: 'Consultez les moyennes et relevés trimestriels par matricule',
      badge: '0 FCFA',
      badgeColor: 'bg-emerald-500 text-white',
      icon: FileSpreadsheet,
      gradient: 'from-orange-500 to-amber-600',
      iconColor: 'text-[#F27D26]',
    },
    {
      id: 'communiques',
      title: 'Communiqués Officiels',
      desc: 'Notes de service, arrêtés de la direction et consignes',
      badge: activeAnnouncements.length > 0 ? `${activeAnnouncements.length} actifs` : undefined,
      badgeColor: 'bg-red-500 text-white',
      icon: Megaphone,
      gradient: 'from-[#0D1F36] to-[#1A365D]',
      iconColor: 'text-amber-400',
    },
    {
      id: 'notifications',
      title: 'Centre de Notifications',
      desc: 'Alertes en direct sur votre appareil avec alertes sonores',
      badge: 'Push Web',
      badgeColor: 'bg-blue-500 text-white',
      icon: Bell,
      gradient: 'from-[#0D1F36] to-[#1A365D]',
      iconColor: 'text-sky-400',
    },
    {
      id: 'evenements',
      title: 'Agenda & Examens',
      desc: 'Calendrier des compositions harmonisées et examens d\'État',
      icon: Calendar,
      gradient: 'from-[#0D1F36] to-[#1A365D]',
      iconColor: 'text-emerald-400',
    },
    {
      id: 'actualites',
      title: 'Vie de l\'Institut',
      desc: 'Actualités pédagogiques, innovations et projets d\'ateliers',
      icon: Newspaper,
      gradient: 'from-[#0D1F36] to-[#1A365D]',
      iconColor: 'text-indigo-400',
    },
    {
      id: 'documents',
      title: 'Documents Officiels',
      desc: 'Règlement intérieur, fiches d\'inscription et syllabus',
      icon: FileText,
      gradient: 'from-[#0D1F36] to-[#1A365D]',
      iconColor: 'text-teal-400',
    },
    {
      id: 'galerie',
      title: 'Galerie des Ateliers',
      desc: 'Photos des laboratoires, salles spécialisées et cérémonies',
      icon: ImageIcon,
      gradient: 'from-[#0D1F36] to-[#1A365D]',
      iconColor: 'text-purple-400',
    },
    {
      id: 'contact',
      title: 'Permanence & Contact',
      desc: 'Joindre le secrétariat, localisation et renseignements',
      icon: PhoneCall,
      gradient: 'from-[#0D1F36] to-[#1A365D]',
      iconColor: 'text-orange-400',
    },
  ];

  const poles = [
    {
      icon: Cpu,
      code: 'F2',
      title: 'Sciences & Électronique',
      description: 'Robotique, automatisme industriel, microcontrôleurs et télécommunications.',
      tag: 'Génie Électronique',
      badgeColor: 'bg-[#1A365D] text-blue-200 border-blue-400/30',
    },
    {
      icon: Building2,
      code: 'F4',
      title: 'Génie Civil & Bâtiment',
      description: 'Topographie moderne, calcul des structures, métré, dessin technique et modélisation BIM.',
      tag: 'Construction & Travaux',
      badgeColor: 'bg-[#1A365D] text-amber-200 border-amber-400/30',
    },
    {
      icon: Zap,
      code: 'F3',
      title: 'Électrotechnique & Énergies',
      description: 'Réseaux électriques industriels, énergies solaires renouvelables et maintenance.',
      tag: 'Énergie & Systèmes',
      badgeColor: 'bg-[#1A365D] text-emerald-200 border-emerald-400/30',
    },
    {
      icon: TrendingUp,
      code: 'G2 / BTS',
      title: 'Gestion & Tertiaire',
      description: 'Comptabilité financière, gestion des organisations, fiscalité et informatique.',
      tag: 'Management & Finance',
      badgeColor: 'bg-[#1A365D] text-indigo-200 border-indigo-400/30',
    },
  ];

  return (
    <div className="w-full bg-slate-50">
      
      {/* 1. HERO BANNER - Rich Navy Blue (#0D1F36 / #0A192F) */}
      <div className="relative bg-gradient-to-b from-[#0D1F36] via-[#0F2942] to-[#1A365D] text-white py-12 sm:py-16 overflow-hidden border-b border-blue-950">
        
        {/* Subtle background tech grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Main Headline Column */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Badge label */}
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-blue-100 border border-white/20 backdrop-blur-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Pôle d'Enseignement Technique & Scientifique d'Élite</span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                L'Excellence Technique, Scientifique & Professionnelle
              </h1>

              {/* Description */}
              <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
                L'<strong className="text-white font-bold">Institut Polytechnique LA PAIX (IPP)</strong> forme les techniciens supérieurs, bacheliers d'élite et cadres opérationnels grâce à des ateliers pratiques équipés et un encadrement académique certifié.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('resultats')}
                  id="btn-hero-results"
                  className="flex items-center px-5 py-3 rounded-xl bg-gradient-to-r from-[#F27D26] to-[#E85D04] hover:from-orange-600 hover:to-orange-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  <span>Consulter les Résultats Scolaires</span>
                  <ChevronRight className="w-4 h-4 ml-1.5" />
                </button>

                <button
                  onClick={() => onNavigate('communiques')}
                  className="flex items-center px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 backdrop-blur-xs transition-colors cursor-pointer"
                >
                  <Megaphone className="w-4 h-4 mr-1.5 text-[#F27D26]" />
                  <span>Communiqués ({activeAnnouncements.length})</span>
                </button>
              </div>

              {/* Key trust indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-blue-900/60 text-xs text-blue-200">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-medium text-slate-200">Diplômes Reconnus d'État</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-medium text-slate-200">Laboratoires Modernes</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-medium text-slate-200">Consultation 0 FCFA</span>
                </div>
              </div>
            </div>

            {/* Performance Indicators Card (Deep Navy Blue #071322 / #0D1F36) */}
            <div className="lg:col-span-5">
              <div className="bg-[#071322]/90 rounded-2xl p-6 sm:p-7 shadow-xl border border-blue-900/60 relative overflow-hidden backdrop-blur-md">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-blue-950">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-[#1A365D] text-white flex items-center justify-center font-black text-xs border border-blue-400/30">
                      <span className="text-[#F27D26]">IPP</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white">Indicateurs Académiques</h3>
                      <p className="text-[11px] text-blue-200/80">{settings.academicYear || '2026-2027'} • Année Officielle</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                    Certifié
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#0D1F36] p-3.5 rounded-xl border border-blue-900/40">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {settings.stats.successRate}%
                    </span>
                    <p className="text-[11px] font-semibold text-blue-200 mt-0.5">Taux de Réussite</p>
                  </div>

                  <div className="bg-[#0D1F36] p-3.5 rounded-xl border border-blue-900/40">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {settings.stats.studentsCount}+
                    </span>
                    <p className="text-[11px] font-semibold text-blue-200 mt-0.5">Élèves & Étudiants</p>
                  </div>

                  <div className="bg-[#0D1F36] p-3.5 rounded-xl border border-blue-900/40">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#F27D26] tracking-tight">
                      {settings.stats.laboratoriesCount}
                    </span>
                    <p className="text-[11px] font-semibold text-blue-200 mt-0.5">Laboratoires & Ateliers</p>
                  </div>

                  <div className="bg-[#0D1F36] p-3.5 rounded-xl border border-blue-900/40">
                    <span className="text-2xl sm:text-3xl font-extrabold text-sky-400 tracking-tight">
                      {settings.stats.teachersCount}
                    </span>
                    <p className="text-[11px] font-semibold text-blue-200 mt-0.5">Professeurs Certifiés</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-blue-950 flex items-center justify-between text-[11px] text-blue-300/80">
                  <span>Devise : <em>{settings.motto}</em></span>
                  <span className="font-semibold text-[#F27D26]">Portail National</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SERVICES & SECTIONS HUB - Direct Gateways to Standalone Pages */}
      <div className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#F27D26]">
                Navigation Directe
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D1F36] tracking-tight mt-1">
                Espaces & Services de l'Institut
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Accédez directement aux pages dédiées de consultation et d'information.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickNavCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  onClick={() => onNavigate(card.id)}
                  className="group text-left p-5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-blue-300 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#0D1F36] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                        <Icon className={`w-5 h-5 ${card.iconColor}`} />
                      </div>
                      {card.badge && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${card.badgeColor}`}>
                          {card.badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-bold text-sm text-[#0D1F36] group-hover:text-[#F27D26] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1A365D] group-hover:text-[#F27D26]">
                    <span>Ouvrir la page</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. MOT DU DIRECTEUR */}
      <div className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
              <img
                src={settings.directorPhoto}
                alt={settings.directorName}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shadow-xs border-2 border-[#1A365D] ring-2 ring-blue-100"
              />
              <div className="mt-3">
                <h3 className="text-sm sm:text-base font-bold text-[#0D1F36]">{settings.directorName}</h3>
                <p className="text-xs font-bold text-[#F27D26]">{settings.directorTitle}</p>
                <p className="text-[11px] text-slate-500">{settings.name}</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0D1F36] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Message de Bienvenue de la Direction</span>
              </div>
              <blockquote className="text-slate-700 text-xs sm:text-sm leading-relaxed italic border-l-4 border-[#1A365D] pl-3 py-1">
                "{settings.directorWord}"
              </blockquote>
              <div className="pt-2 text-xs text-slate-600 flex flex-wrap items-center gap-4">
                <span className="flex items-center font-medium"><MapPin className="w-3.5 h-3.5 mr-1 text-[#F27D26]" /> {settings.address}, {settings.city}</span>
                <span className="flex items-center font-medium"><Clock className="w-3.5 h-3.5 mr-1 text-[#F27D26]" /> {settings.openingHours?.split('|')[0] || '07h30 - 17h30'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. FILIÈRES ET PÔLES D'EXCELLENCE (Deep Navy) */}
      <div id="poles-formations" className="py-14 bg-[#0D1F36] text-white border-b border-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#F27D26]">Formations & Métiers d'Avenir</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">
              Nos Pôles de Spécialités Techniques
            </h2>
            <p className="text-xs sm:text-sm text-blue-200 mt-2">
              Des cursus complets du second cycle technique au brevet de technicien supérieur (BTS) avec ateliers pratiques intégrés.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {poles.map((pole, idx) => {
              const Icon = pole.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#071322] rounded-xl p-5 border border-blue-900/60 shadow-md hover:border-blue-500/50 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#1A365D] text-[#F27D26] border border-blue-400/20">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2 py-0.5 rounded text-[11px] font-black bg-[#1A365D] text-white border border-blue-400/30">
                        {pole.code}
                      </span>
                    </div>
                    
                    <h3 className="text-sm font-bold text-white mb-1.5">{pole.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{pole.description}</p>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-blue-950 flex items-center justify-between text-[11px]">
                    <span className="text-blue-300 font-medium">{pole.tag}</span>
                    <span className="font-bold text-[#F27D26]">IPP Certifié</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
