import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  Clock, 
  Users, 
  Megaphone, 
  ChevronRight, 
  Volume2, 
  Filter,
  Calendar,
  X
} from 'lucide-react';
import { Announcement, AnnouncementPriority } from '../types';
import { soundNotificationService } from '../services/soundNotification';

interface UrgentAnnouncementsProps {
  announcements: Announcement[];
  onSelectAnnouncement?: (announcement: Announcement) => void;
}

export const UrgentAnnouncements: React.FC<UrgentAnnouncementsProps> = ({
  announcements = [],
}) => {
  const [filterPriority, setFilterPriority] = useState<string>('ALL');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [flashDismissed, setFlashDismissed] = useState(false);

  const safeAnnouncements = Array.isArray(announcements) ? announcements : [];
  const activeAnnouncements = safeAnnouncements.filter(a => a?.isActive);
  const urgentItems = activeAnnouncements.filter(a => a?.priority === 'urgent');

  const filteredList = activeAnnouncements.filter(a => {
    if (filterPriority === 'ALL') return true;
    return a.priority === filterPriority;
  });

  const getPriorityBadge = (priority: AnnouncementPriority) => {
    switch (priority) {
      case 'urgent':
        return {
          bg: 'bg-red-50 text-red-700 border-red-200',
          label: 'URGENT',
          icon: AlertTriangle,
          dotColor: 'bg-red-600',
        };
      case 'important':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          label: 'IMPORTANT',
          icon: Info,
          dotColor: 'bg-amber-500',
        };
      default:
        return {
          bg: 'bg-blue-50 text-blue-800 border-blue-200',
          label: 'INFORMATION',
          icon: CheckCircle2,
          dotColor: 'bg-blue-600',
        };
    }
  };

  const handleTestChime = (p: AnnouncementPriority) => {
    soundNotificationService.playChime(p);
  };

  return (
    <section id="communiques" className="w-full">
      {/* Sleek, Non-Intrusive Top Urgent Banner */}
      {urgentItems.length > 0 && !flashDismissed && (
        <div className="bg-red-600 text-white px-4 py-2 text-xs shadow-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5 flex-1 min-w-0">
              <span className="inline-flex items-center space-x-1 bg-white text-red-700 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0">
                <AlertTriangle className="w-3 h-3 text-red-600" />
                <span>FLASH OFFICIEL</span>
              </span>
              <p className="font-medium truncate">
                <strong className="font-bold">{urgentItems[0].title} :</strong> {urgentItems[0].content}
              </p>
            </div>
            <div className="flex items-center space-x-3 shrink-0">
              <button
                onClick={() => setSelectedAnnouncement(urgentItems[0])}
                className="text-amber-200 hover:text-white font-bold underline cursor-pointer text-xs"
              >
                Lire le communiqué
              </button>
              <button
                onClick={() => setFlashDismissed(true)}
                className="text-white/80 hover:text-white p-0.5 rounded"
                title="Masquer le bandeau flash"
                aria-label="Fermer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Communiqués Section */}
      <div className="py-12 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center space-x-1.5 text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-1">
                <Megaphone className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Affichage Légal & Administratif</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A365D]">
                Communiqués de la Direction
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl">
                Consultez en temps réel les notes de service, décisions du conseil et alertes officielles de l'établissement.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
              <button
                onClick={() => setFilterPriority('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filterPriority === 'ALL'
                    ? 'bg-[#1A365D] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tous ({activeAnnouncements.length})
              </button>
              <button
                onClick={() => setFilterPriority('urgent')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filterPriority === 'urgent'
                    ? 'bg-red-600 text-white'
                    : 'text-red-700 hover:bg-red-50'
                }`}
              >
                Urgents
              </button>
              <button
                onClick={() => setFilterPriority('important')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filterPriority === 'important'
                    ? 'bg-[#F27D26] text-white'
                    : 'text-orange-700 hover:bg-orange-50'
                }`}
              >
                Importants
              </button>
              <button
                onClick={() => setFilterPriority('information')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filterPriority === 'information'
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-700 hover:bg-blue-50'
                }`}
              >
                Informations
              </button>
            </div>
          </div>

          {/* Announcement Grid / Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredList.map((ann) => {
              const badge = getPriorityBadge(ann.priority);
              const formattedDate = new Date(ann.publishedAt).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              });

              return (
                <div
                  key={ann.id}
                  id={`card-announcement-${ann.id}`}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:shadow-sm hover:border-[#1A365D]/30 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dotColor} mr-1.5`} />
                        {badge.label}
                      </span>

                      <div className="flex items-center space-x-1.5 text-slate-400 text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{formattedDate}</span>
                      </div>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-[#1A365D] mb-1.5 line-clamp-2 leading-snug">
                      {ann.title}
                    </h3>

                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                      {ann.content}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 flex items-center text-[11px] font-medium">
                      <Users className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      {ann.targetAudience || 'Tous les apprenants'}
                    </span>

                    <button
                      onClick={() => {
                        handleTestChime(ann.priority);
                        setSelectedAnnouncement(ann);
                      }}
                      className="text-[#1A365D] hover:text-[#F27D26] font-bold flex items-center group cursor-pointer transition-colors"
                    >
                      <span>Consulter</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedAnnouncement && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getPriorityBadge(selectedAnnouncement.priority).bg}`}>
                {getPriorityBadge(selectedAnnouncement.priority).label}
              </span>
              <span className="text-xs text-slate-400">
                Publié le {new Date(selectedAnnouncement.publishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-[#1A365D] mb-3">
              {selectedAnnouncement.title}
            </h3>

            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 mb-5 whitespace-pre-line">
              {selectedAnnouncement.content}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Cible : {selectedAnnouncement.targetAudience || 'Tous'}
              </span>
              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="px-4 py-2 bg-[#1A365D] text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
