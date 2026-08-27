import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Volume2, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Clock, 
  Sparkles,
  Info,
  VolumeX,
  ArrowUp,
  Filter,
  CheckCheck,
  Radio
} from 'lucide-react';
import { SystemNotification } from '../types';
import { soundNotificationService } from '../services/soundNotification';

interface NotificationsSectionProps {
  notifications: SystemNotification[];
  onMarkAllAsRead?: () => void;
  onNavigateToAccueil?: () => void;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
}

export const NotificationsSection: React.FC<NotificationsSectionProps> = ({
  notifications,
  onMarkAllAsRead,
  onNavigateToAccueil,
  soundEnabled = true,
  onToggleSound,
}) => {
  const [filter, setFilter] = useState<'all' | 'urgent' | 'important' | 'information'>('all');
  const [permissionState, setPermissionState] = useState<NotificationPermission>('default');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermissionState(Notification.permission);
    }
  }, []);

  const handleRequestPermission = async () => {
    const perm = await soundNotificationService.requestPermission();
    setPermissionState(perm);
    if (perm === 'granted') {
      soundNotificationService.sendSystemNotification('Notifications IPP Activées', {
        body: 'Vous recevrez désormais les alertes et résultats en direct sur votre appareil.',
        priority: 'information',
      });
    }
  };

  const handleTestChime = (p: 'information' | 'important' | 'urgent') => {
    soundNotificationService.playChime(p);
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'all') return true;
    return n.priority === filter;
  });

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-red-100 text-red-700 border border-red-200 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            <span>URGENT</span>
          </span>
        );
      case 'important':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200">
            IMPORTANT
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
            INFO
          </span>
        );
    }
  };

  return (
    <section id="notifications" className="w-full py-12 sm:py-16 bg-slate-100 border-t border-slate-200 scroll-mt-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold bg-[#1A365D] text-blue-100 border border-blue-400/30 mb-2">
              <Radio className="w-3.5 h-3.5 text-[#F27D26] animate-pulse" />
              <span>Diffusion & Alertes en Temps Réel</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D1F36] tracking-tight">
              Centre de Notifications & Alertes
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Historique complet des diffusions officielles, alertes examens et avertissements de l'Institut.
            </p>
          </div>

          {/* Quick Actions at Top of Section */}
          <div className="flex items-center space-x-2">
            {onMarkAllAsRead && (
              <button
                onClick={onMarkAllAsRead}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs border border-slate-300 shadow-2xs transition-colors cursor-pointer"
              >
                <CheckCheck className="w-4 h-4 text-emerald-600" />
                <span>Tout marquer lu</span>
              </button>
            )}

            {onNavigateToAccueil && (
              <button
                onClick={onNavigateToAccueil}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#1A365D] hover:bg-[#23487A] text-white font-semibold text-xs transition-colors cursor-pointer"
                title="Remonter en haut de page"
              >
                <ArrowUp className="w-4 h-4 text-[#F27D26]" />
                <span>Haut de page</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Notification Card Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          
          {/* Push Permission & Audio Bar */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0D1F36] to-[#1A365D] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-blue-900">
            
            {/* Push Status */}
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-white/10 text-white border border-white/20">
                <Bell className="w-5 h-5 text-[#F27D26]" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    permissionState === 'granted' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`} />
                  <h4 className="text-xs sm:text-sm font-bold text-white">
                    {permissionState === 'granted' ? 'Notifications Push Activées' : 'Activer les alertes sur votre appareil'}
                  </h4>
                </div>
                <p className="text-[11px] text-blue-200 mt-0.5">
                  Recevez immédiatement les résultats de votre classe et les annonces de la Direction.
                </p>
              </div>
            </div>

            {/* Permission / Sound Controls */}
            <div className="flex items-center space-x-2 self-start sm:self-auto">
              {permissionState !== 'granted' && (
                <button
                  onClick={handleRequestPermission}
                  className="px-3.5 py-1.5 rounded-lg bg-[#F27D26] hover:bg-orange-600 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  Autoriser Push
                </button>
              )}

              {onToggleSound && (
                <button
                  onClick={onToggleSound}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    soundEnabled 
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' 
                      : 'bg-white/10 text-slate-300 hover:bg-white/20'
                  }`}
                >
                  {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{soundEnabled ? 'Sons On' : 'Sons Off'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Sound Preview Tester Chips */}
          <div className="px-4 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2 text-slate-600 font-medium">
              <Sparkles className="w-4 h-4 text-[#F27D26]" />
              <span>Tester les carillons sonores :</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => handleTestChime('information')}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-slate-100 text-blue-800 text-[11px] font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer flex items-center space-x-1"
              >
                <Volume2 className="w-3 h-3 text-blue-600" />
                <span>Info</span>
              </button>
              <button
                onClick={() => handleTestChime('important')}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-slate-100 text-amber-800 text-[11px] font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer flex items-center space-x-1"
              >
                <Volume2 className="w-3 h-3 text-amber-600" />
                <span>Important</span>
              </button>
              <button
                onClick={() => handleTestChime('urgent')}
                className="px-2.5 py-1 rounded-md bg-white hover:bg-slate-100 text-red-800 text-[11px] font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer flex items-center space-x-1"
              >
                <Volume2 className="w-3 h-3 text-red-600" />
                <span>Urgent</span>
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="px-4 sm:px-6 py-3 bg-white border-b border-slate-200 flex items-center space-x-1.5 overflow-x-auto">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-[#0D1F36] text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Toutes ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('urgent')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                filter === 'urgent'
                  ? 'bg-red-600 text-white shadow-2xs'
                  : 'text-red-700 hover:bg-red-50'
              }`}
            >
              Urgentes ({notifications.filter(n => n.priority === 'urgent').length})
            </button>
            <button
              onClick={() => setFilter('important')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                filter === 'important'
                  ? 'bg-amber-600 text-white shadow-2xs'
                  : 'text-amber-800 hover:bg-amber-50'
              }`}
            >
              Importantes ({notifications.filter(n => n.priority === 'important').length})
            </button>
            <button
              onClick={() => setFilter('information')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                filter === 'information'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-blue-800 hover:bg-blue-50'
              }`}
            >
              Informations ({notifications.filter(n => n.priority === 'information').length})
            </button>
          </div>

          {/* Notifications Feed */}
          <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12 px-4 text-slate-500">
                <Bell className="w-10 h-10 mx-auto text-slate-300 mb-2 stroke-[1.5]" />
                <p className="text-sm font-semibold text-slate-700">Aucune notification dans cette catégorie</p>
                <p className="text-xs text-slate-400 mt-0.5">Toutes les annonces et alertes publiées apparaîtront ici.</p>
              </div>
            ) : (
              filteredNotifications.map((notif) => (
                <div 
                  key={notif.id}
                  className={`p-4 sm:p-5 transition-colors flex items-start space-x-3.5 ${
                    notif.isRead ? 'bg-white hover:bg-slate-50/80' : 'bg-blue-50/40 hover:bg-blue-50/80'
                  }`}
                >
                  <div className={`mt-0.5 p-2 rounded-xl shrink-0 ${
                    notif.priority === 'urgent' 
                      ? 'bg-red-100 text-red-600' 
                      : notif.priority === 'important'
                      ? 'bg-amber-100 text-amber-600'
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    <Bell className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <div className="flex items-center space-x-2 min-w-0">
                        <h4 className="text-sm font-bold text-slate-900 truncate">
                          {notif.title}
                        </h4>
                        {!notif.isRead && (
                          <span className="w-2 h-2 rounded-full bg-[#F27D26] shrink-0" />
                        )}
                      </div>
                      {getPriorityBadge(notif.priority)}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {notif.message}
                    </p>

                    <div className="flex items-center space-x-3 mt-2 text-[11px] text-slate-400 font-medium">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{new Date(notif.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                      </span>
                      <span>•</span>
                      <span className="text-slate-500">Institut Polytechnique LA PAIX</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Bottom Card Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Système de notification officiel de l'établissement.</span>
            </div>

            {onNavigateToAccueil && (
              <button
                onClick={onNavigateToAccueil}
                className="flex items-center space-x-1 text-[#0D1F36] hover:text-[#F27D26] font-bold transition-colors cursor-pointer"
              >
                <span>Revenir à l'Accueil (Haut)</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
