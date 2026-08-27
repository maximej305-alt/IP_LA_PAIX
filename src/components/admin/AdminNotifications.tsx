import React, { useState } from 'react';
import { 
  Bell, 
  Send, 
  Volume2, 
  CheckCircle2, 
  Radio, 
  Users, 
  Sparkles,
  Smartphone
} from 'lucide-react';
import { AnnouncementPriority, SystemNotification } from '../../types';
import { soundNotificationService } from '../../services/soundNotification';
import { dataStore } from '../../services/store';

interface AdminNotificationsProps {
  onNotificationBroadcast?: () => void;
}

export const AdminNotifications: React.FC<AdminNotificationsProps> = ({
  onNotificationBroadcast,
}) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [priority, setPriority] = useState<AnnouncementPriority>('important');
  const [audience, setAudience] = useState<'Tous' | 'Terminales' | 'Parents' | 'Ateliers'>('Tous');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;

    // Send Web Push notification
    soundNotificationService.sendSystemNotification(title, {
      body,
      priority,
    });

    // Save into notifications store
    const newNotif: SystemNotification = {
      id: `notif-${Date.now().toString(36)}`,
      title,
      body,
      priority,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    dataStore.saveNotification(newNotif);

    setSentSuccess(true);
    if (onNotificationBroadcast) onNotificationBroadcast();

    setTimeout(() => {
      setSentSuccess(false);
      setTitle('');
      setBody('');
    }, 3000);
  };

  const handleTestSound = (p: AnnouncementPriority) => {
    soundNotificationService.playChime(p);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <h2 className="text-xl font-bold text-[#0A2540] flex items-center">
          <Bell className="w-5 h-5 mr-2 text-blue-900" />
          <span>Centre de Diffusion Push & Alertes Sonores</span>
        </h2>
        <p className="text-xs text-slate-600 mt-1">
          Diffusez des notifications Web Push instantanées avec carillons audio Web Audio API vers tous les téléphones et ordinateurs connectés.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Broadcast Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
          <h3 className="text-sm font-bold text-[#0A2540] mb-4 flex items-center">
            <Radio className="w-4 h-4 mr-2 text-amber-500" />
            <span>Diffuser une Notification en Direct</span>
          </h3>

          {sentSuccess ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="text-sm font-bold text-emerald-900">Notification Push Diffusée !</h4>
              <p className="text-xs text-emerald-700">
                L'alerte a été émise avec succès avec son carillon institutionnel.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBroadcast} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Titre de la notification <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Résultats du 1er Trimestre Disponibles !"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Niveau d'Urgence & Son
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as AnnouncementPriority)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="information">Information (Chime Doux C-E)</option>
                    <option value="important">Important (Chime E-G)</option>
                    <option value="urgent">Urgent (Chime A-D)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Audience Cible
                  </label>
                  <select
                    value={audience}
                    onChange={(e) => setAudience(e.target.value as typeof audience)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="Tous">Tous les abonnés</option>
                    <option value="Terminales">Classes de Terminale</option>
                    <option value="Parents">Parents d'élèves</option>
                    <option value="Ateliers">Sections Techniques</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Message de la Notification <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Les bulletins de notes sont consultables en ligne dès maintenant avec votre nom..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0A2540] hover:bg-blue-900 text-white font-bold py-2.5 px-4 rounded-lg text-xs transition-colors flex items-center justify-center space-x-2 shadow-xs cursor-pointer"
              >
                <Send className="w-4 h-4 text-amber-400" />
                <span>Diffuser Immédiatement sur le Réseau IPP</span>
              </button>
            </form>
          )}
        </div>

        {/* Audio testing & Push Protocol specs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-3">
            <h4 className="text-xs font-bold text-[#0A2540] uppercase tracking-wider flex items-center">
              <Volume2 className="w-4 h-4 mr-1.5 text-blue-900" />
              <span>Tester les Carillons Sonores</span>
            </h4>
            <p className="text-xs text-slate-500">
              Générés par synthèse d'oscillateur Web Audio API sans fichiers audio externes lourds.
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => handleTestSound('information')}
                className="w-full py-2 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-bold border border-blue-200 flex items-center justify-between transition-colors"
              >
                <span>Information (Doux C5-E5)</span>
                <Volume2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleTestSound('important')}
                className="w-full py-2 px-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 flex items-center justify-between transition-colors"
              >
                <span>Important (Alerte E5-G5)</span>
                <Volume2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleTestSound('urgent')}
                className="w-full py-2 px-3 rounded-lg bg-red-50 hover:bg-red-100 text-red-900 text-xs font-bold border border-red-200 flex items-center justify-between transition-colors"
              >
                <span>Urgent (Alerte A5-D6)</span>
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-2 text-xs text-slate-600">
            <h4 className="font-bold text-[#0A2540] flex items-center">
              <Smartphone className="w-4 h-4 mr-1.5 text-amber-500" />
              <span>Compatibilité Mobile & Navigateurs</span>
            </h4>
            <p>
              Les notifications Web Push fonctionnent sur Chrome, Firefox, Edge, Android et iOS (avec PWA ajoutée à l'écran d'accueil).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
