import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Volume2, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  ShieldCheck, 
  Clock, 
  Sparkles,
  Info
} from 'lucide-react';
import { SystemNotification } from '../types';
import { soundNotificationService } from '../services/soundNotification';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: SystemNotification[];
  onMarkAllAsRead?: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
}) => {
  const [permissionState, setPermissionState] = useState<NotificationPermission>('default');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermissionState(Notification.permission);
    }
  }, [isOpen]);

  if (!isOpen) return null;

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

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[85vh] overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
        {/* Modal Header */}
        <div className="bg-[#1A365D] text-white p-5 flex items-center justify-between border-b border-[#F27D26]">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded bg-[#F27D26] text-white">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Centre de Notifications IPP</h3>
              <p className="text-xs text-slate-300">Alertes Web Push & Notifications Sonores</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Permission Banner */}
        <div className="p-4 bg-[#F8FAFC] border-b border-slate-200">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center space-x-2 text-xs">
              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                permissionState === 'granted' ? 'bg-emerald-500 ring-2 ring-emerald-200' : 'bg-[#F27D26] ring-2 ring-orange-200'
              }`} />
              <span className="font-medium text-slate-700">
                Statut Push : {permissionState === 'granted' ? 'Autorisé sur ce navigateur' : 'En attente d\'autorisation'}
              </span>
            </div>

            {permissionState !== 'granted' && (
              <button
                onClick={handleRequestPermission}
                className="px-3 py-1 bg-[#F27D26] hover:bg-[#d96615] text-white font-bold text-xs rounded shadow-2xs transition-colors cursor-pointer"
              >
                Activer
              </button>
            )}
          </div>
        </div>

        {/* Sound Test Panel */}
        <div className="p-4 bg-white border-b border-slate-200">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold text-slate-700 flex items-center">
              <Volume2 className="w-3.5 h-3.5 mr-1 text-[#1A365D]" />
              Tester les carillons sonores institutionnels :
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleTestChime('information')}
              className="flex-1 py-1.5 px-2 bg-blue-50 hover:bg-blue-100 text-[#1A365D] rounded text-[11px] font-semibold border border-blue-200 transition-colors cursor-pointer"
            >
              Info (Harmonie C-E)
            </button>
            <button
              onClick={() => handleTestChime('important')}
              className="flex-1 py-1.5 px-2 bg-orange-50 hover:bg-orange-100 text-orange-950 rounded text-[11px] font-semibold border border-orange-200 transition-colors cursor-pointer"
            >
              Important (E-G)
            </button>
            <button
              onClick={() => handleTestChime('urgent')}
              className="flex-1 py-1.5 px-2 bg-red-50 hover:bg-red-100 text-red-900 rounded text-[11px] font-semibold border border-red-200 transition-colors cursor-pointer"
            >
              Urgent (A-D)
            </button>
          </div>
        </div>

        {/* Notification History List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-bold uppercase tracking-wider text-slate-600">Historique Récent</span>
            {onMarkAllAsRead && notifications.length > 0 && (
              <button onClick={onMarkAllAsRead} className="text-[#1A365D] font-semibold hover:underline cursor-pointer">
                Tout marquer comme lu
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="py-8 text-center text-slate-400">
              <Info className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-xs">Aucune notification pour le moment.</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Les avis d'examens et résultats apparaîtront ici.</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                className="p-3 rounded border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full uppercase ${
                    notif.priority === 'urgent'
                      ? 'bg-red-100 text-red-800'
                      : notif.priority === 'important'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-[#1A365D]'
                  }`}>
                    {notif.priority}
                  </span>
                  <span className="text-[10px] text-slate-400 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(notif.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-[#1A365D]">{notif.title}</h4>
                <p className="text-xs text-slate-600 mt-0.5">{notif.body}</p>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F8FAFC] border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#1A365D] text-white rounded text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
