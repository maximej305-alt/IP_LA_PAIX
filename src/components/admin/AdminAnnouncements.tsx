import React, { useState } from 'react';
import { 
  Megaphone, 
  Plus, 
  Trash2, 
  Edit3, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  Clock, 
  Volume2
} from 'lucide-react';
import { Announcement, AnnouncementPriority } from '../../types';
import { dataStore } from '../../services/store';
import { soundNotificationService } from '../../services/soundNotification';

interface AdminAnnouncementsProps {
  announcements: Announcement[];
  onUpdateAnnouncements: (announcements: Announcement[]) => void;
}

export const AdminAnnouncements: React.FC<AdminAnnouncementsProps> = ({
  announcements = [],
  onUpdateAnnouncements,
}) => {
  const safeAnnouncements = Array.isArray(announcements) ? announcements : [];
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<AnnouncementPriority>('important');
  const [targetAudience, setTargetAudience] = useState<'Tous' | 'Élèves' | 'Parents' | 'Enseignants'>('Tous');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newAnnouncement: Announcement = {
      id: `ann-${Date.now().toString(36)}`,
      title,
      content,
      priority,
      publishedAt: new Date().toISOString(),
      isActive: true,
      targetAudience,
    };

    const updated = [newAnnouncement, ...safeAnnouncements];
    dataStore.saveAnnouncements(updated);
    onUpdateAnnouncements(updated);

    // Trigger sound alert
    soundNotificationService.playChime(priority);

    // Close & reset
    setShowModal(false);
    setTitle('');
    setContent('');
    setPriority('important');
  };

  const handleToggleActive = (id: string) => {
    const updated = safeAnnouncements.map((a) => {
      if (a.id === id) return { ...a, isActive: !a.isActive };
      return a;
    });
    dataStore.saveAnnouncements(updated);
    onUpdateAnnouncements(updated);
  };

  const handleDelete = (id: string) => {
    if (confirm('Supprimer ce communiqué officiel ?')) {
      const updated = safeAnnouncements.filter((a) => a.id !== id);
      dataStore.saveAnnouncements(updated);
      onUpdateAnnouncements(updated);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540] flex items-center">
            <Megaphone className="w-5 h-5 mr-2 text-red-600" />
            <span>Gestion des Communiqués & Flash Info</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Publiez les avis urgents, notes de service et alertes visibles immédiatement sur le site.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Nouveau Communiqué</span>
        </button>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="divide-y divide-slate-100">
          {safeAnnouncements.map((ann) => (
            <div key={ann.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    ann.priority === 'urgent'
                      ? 'bg-red-100 text-red-800'
                      : ann.priority === 'important'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {ann.priority}
                  </span>
                  <h4 className="text-sm font-bold text-[#0A2540]">{ann.title}</h4>
                  <span className="text-[11px] text-slate-400">
                    ({ann.targetAudience || 'Tous'})
                  </span>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 max-w-3xl">
                  {ann.content}
                </p>

                <span className="text-[11px] text-slate-400 block pt-1">
                  Publié le {new Date(ann.publishedAt).toLocaleDateString('fr-FR')}
                </span>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <button
                  onClick={() => soundNotificationService.playChime(ann.priority)}
                  className="p-1.5 text-slate-400 hover:text-blue-900 rounded-lg hover:bg-blue-50"
                  title="Écouter le carillon"
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleToggleActive(ann.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    ann.isActive
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {ann.isActive ? 'En Ligne' : 'Masqué'}
                </button>

                <button
                  onClick={() => handleDelete(ann.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-[#0A2540] mb-4">
              Créer un Communiqué Officiel
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Titre du Communiqué <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Fermeture exceptionnelle des ateliers ce vendredi"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Niveau de Priorité
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as AnnouncementPriority)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="information">Information (Standard)</option>
                    <option value="important">Important (Avis)</option>
                    <option value="urgent">Urgent (Flash Rouge)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Audience Ciblée
                  </label>
                  <select
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value as typeof targetAudience)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="Tous">Toute la communauté</option>
                    <option value="Élèves">Élèves uniquement</option>
                    <option value="Parents">Parents d'élèves</option>
                    <option value="Enseignants">Corps professoral</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Contenu détaillé <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Texte complet de la note de service ou communiqué..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 transition-colors"
                >
                  Diffuser le Communiqué
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
