import React from 'react';
import { 
  FileSpreadsheet, 
  Megaphone, 
  BookOpen, 
  Calendar, 
  FileText, 
  Bell, 
  Users, 
  TrendingUp, 
  Clock, 
  PlusCircle, 
  CheckCircle2, 
  AlertTriangle,
  Server,
  Layers
} from 'lucide-react';
import { 
  AdminUser, 
  ResultPublication, 
  Announcement, 
  NewsItem, 
  SchoolEvent, 
  SchoolDocument 
} from '../../types';

interface AdminDashboardProps {
  currentUser: AdminUser;
  publications: ResultPublication[];
  announcements: Announcement[];
  news: NewsItem[];
  events: SchoolEvent[];
  documents: SchoolDocument[];
  onNavigateTab: (tabId: string) => void;
  onOpenDocsSpec: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  publications = [],
  announcements = [],
  news = [],
  events = [],
  documents = [],
  onNavigateTab,
  onOpenDocsSpec,
}) => {
  const safePubs = Array.isArray(publications) ? publications : [];
  const safeAnnouncements = Array.isArray(announcements) ? announcements : [];
  const safeNews = Array.isArray(news) ? news : [];
  const safeEvents = Array.isArray(events) ? events : [];
  const safeDocs = Array.isArray(documents) ? documents : [];

  const publishedResultsCount = safePubs.filter((p) => p?.isPublished).length;
  const activeAnnouncementsCount = safeAnnouncements.filter((a) => a?.isActive).length;
  const urgentAnnouncementsCount = safeAnnouncements.filter((a) => a?.isActive && a?.priority === 'urgent').length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-[#1A365D] text-white rounded-lg p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-[#F27D26]">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-[#F27D26] uppercase tracking-widest mb-1">
            <span>Session Active</span>
            <span>•</span>
            <span>Rôle : {currentUser.role === 'ADMIN' ? 'Administrateur Général' : 'Éditeur de Contenu'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Bonjour, {currentUser.name}
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Bienvenue sur le tableau de bord de gestion de l'Institut Polytechnique LA PAIX. Toutes les modifications effectuées ici sont répercutées instantanément sur le site public.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => onNavigateTab('results')}
            className="px-4 py-2.5 bg-[#F27D26] hover:bg-[#d96615] text-white rounded text-xs font-bold transition-colors flex items-center shadow-2xs cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 mr-1.5" />
            <span>Nouveaux Résultats Excel</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Results */}
        <div 
          onClick={() => onNavigateTab('results')}
          className="bg-white p-5 rounded-lg border border-slate-200 shadow-2xs hover:border-[#1A365D] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Résultats Publiés</span>
            <div className="p-2 bg-blue-50 text-[#1A365D] rounded">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-[#1A365D]">{publishedResultsCount}</span>
            <span className="text-xs text-slate-400">sessions actives</span>
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold mt-2 flex items-center">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Moteur Excel opérationnel
          </p>
        </div>

        {/* Card 2: Communiqués */}
        <div 
          onClick={() => onNavigateTab('announcements')}
          className="bg-white p-5 rounded-lg border border-slate-200 shadow-2xs hover:border-[#1A365D] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Communiqués</span>
            <div className="p-2 bg-red-50 text-red-700 rounded">
              <Megaphone className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-red-600">{activeAnnouncementsCount}</span>
            <span className="text-xs text-slate-400">en ligne</span>
          </div>
          <p className="text-[11px] text-red-600 font-semibold mt-2 flex items-center">
            {urgentAnnouncementsCount > 0 && <AlertTriangle className="w-3 h-3 mr-1" />}
            {urgentAnnouncementsCount} flash urgent actif
          </p>
        </div>

        {/* Card 3: News */}
        <div 
          onClick={() => onNavigateTab('news')}
          className="bg-white p-5 rounded-lg border border-slate-200 shadow-2xs hover:border-[#1A365D] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Articles & News</span>
            <div className="p-2 bg-emerald-50 text-emerald-800 rounded">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-[#1A365D]">{news.length}</span>
            <span className="text-xs text-slate-400">articles</span>
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-2">
            {news.filter(n => n.status === 'published').length} publiés • {news.filter(n => n.status === 'draft').length} brouillons
          </p>
        </div>

        {/* Card 4: Documents */}
        <div 
          onClick={() => onNavigateTab('documents')}
          className="bg-white p-5 rounded-lg border border-slate-200 shadow-2xs hover:border-[#1A365D] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Documents PDF/XLS</span>
            <div className="p-2 bg-purple-50 text-purple-800 rounded">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-[#1A365D]">{documents.length}</span>
            <span className="text-xs text-slate-400">fichiers</span>
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-2">
            Règlements, fiches & programmes
          </p>
        </div>
      </div>

      {/* Shortcuts & Server Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent publications list */}
        <div className="lg:col-span-2 bg-white rounded-lg p-6 border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-[#1A365D] flex items-center">
              <FileSpreadsheet className="w-4 h-4 mr-2 text-[#1A365D]" />
              <span>Dernières Publications de Résultats</span>
            </h3>
            <button
              onClick={() => onNavigateTab('results')}
              className="text-xs font-bold text-[#1A365D] hover:underline cursor-pointer"
            >
              Gérer tout
            </button>
          </div>

          <div className="space-y-3">
            {publications.slice(0, 3).map((pub) => (
              <div
                key={pub.id}
                className="p-3.5 rounded bg-[#F8FAFC] border border-slate-200 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-slate-900">{pub.title}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${
                      pub.isPublished ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {pub.isPublished ? 'En ligne' : 'Programmé'}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Fichier : {pub.originalFileName} ({pub.fileSize}) • {pub.parsedStudentsCount} élèves répertoriés
                  </span>
                </div>

                <button
                  onClick={() => onNavigateTab('results')}
                  className="px-3 py-1 bg-white border border-slate-300 rounded text-xs font-semibold hover:bg-slate-100 cursor-pointer"
                >
                  Détails
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Server & 0 FCFA Architecture Info */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-sm text-[#1A365D] flex items-center">
              <Server className="w-4 h-4 mr-2 text-[#F27D26]" />
              <span>Architecture V1 (0 FCFA)</span>
            </h3>
          </div>

          <div className="space-y-2.5 text-xs text-slate-600">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Moteur Backend :</span>
              <span className="font-bold text-slate-900">Python / FastAPI</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Base de données :</span>
              <span className="font-bold text-slate-900">PostgreSQL (Free Tier)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Stockage Excel/PDF :</span>
              <span className="font-bold text-slate-900">Object Storage (R2 / S3)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Web Push :</span>
              <span className="font-bold text-emerald-700">VAPID Actif</span>
            </div>
          </div>

          <button
            onClick={onOpenDocsSpec}
            className="w-full mt-2 py-2 bg-blue-50 hover:bg-blue-100 text-[#1A365D] rounded text-xs font-bold border border-blue-200 flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Consulter les Spécifications Techniques</span>
          </button>
        </div>
      </div>
    </div>
  );
};
