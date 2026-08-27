import React, { useState } from 'react';
import { 
  Calendar, 
  Plus, 
  Trash2, 
  MapPin, 
  Clock, 
  AlertCircle 
} from 'lucide-react';
import { SchoolEvent, EventCategory } from '../../types';
import { dataStore } from '../../services/store';

interface AdminEventsProps {
  events: SchoolEvent[];
  onUpdateEvents: (events: SchoolEvent[]) => void;
}

export const AdminEvents: React.FC<AdminEventsProps> = ({
  events = [],
  onUpdateEvents,
}) => {
  const safeEvents = Array.isArray(events) ? events : [];
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('08h00 - 17h00');
  const [location, setLocation] = useState('Campus IPP');
  const [category, setCategory] = useState<EventCategory>('compositions');
  const [description, setDescription] = useState('');
  const [isImportant, setIsImportant] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;

    const newEvt: SchoolEvent = {
      id: `evt-${Date.now().toString(36)}`,
      title,
      date,
      time,
      location,
      category,
      description,
      isImportant,
    };

    const updated = [newEvt, ...safeEvents];
    dataStore.saveEvents(updated);
    onUpdateEvents(updated);

    setShowModal(false);
    setTitle('');
    setDate('');
    setDescription('');
  };

  const handleDelete = (id: string) => {
    if (confirm('Supprimer cet événement du calendrier ?')) {
      const updated = safeEvents.filter((e) => e.id !== id);
      dataStore.saveEvents(updated);
      onUpdateEvents(updated);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540] flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-blue-900" />
            <span>Calendrier des Événements & Compositions</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Gérez les dates clés des examens, conseils de classe, semaines techniques et rencontres avec les parents.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#0A2540] hover:bg-blue-900 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 shadow-xs cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Ajouter un Événement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {safeEvents.map((evt) => (
          <div key={evt.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex justify-between items-start">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-blue-900 rounded">
                  {evt.category}
                </span>
                {evt.isImportant && (
                  <span className="text-[10px] font-bold text-red-600">● Important</span>
                )}
              </div>
              <h4 className="text-sm font-bold text-[#0A2540]">{evt.title}</h4>
              <p className="text-xs text-slate-600 line-clamp-2">{evt.description}</p>
              <div className="flex items-center space-x-3 text-xs text-slate-400 pt-1">
                <span>{evt.date}</span>
                <span>•</span>
                <span>{evt.time}</span>
                <span>•</span>
                <span>{evt.location}</span>
              </div>
            </div>

            <button
              onClick={() => handleDelete(evt.id)}
              className="text-slate-400 hover:text-red-600 p-1"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-[#0A2540] mb-4">
              Ajouter un Événement au Calendrier
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Intitulé de l'événement <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Soutenances de Projets BTS"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Catégorie
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as EventCategory)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  >
                    <option value="compositions">Compositions</option>
                    <option value="examens">Examens Blancs / Officiels</option>
                    <option value="semaine_technique">Semaine Technique</option>
                    <option value="reunions">Réunions Parents / Conseil</option>
                    <option value="competitions">Compétitions & Sports</option>
                    <option value="ceremonies">Cérémonies & Prix</option>
                    <option value="vacances">Congés & Vacances</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Horaires
                  </label>
                  <input
                    type="text"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Lieu
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isImportant}
                  onChange={(e) => setIsImportant(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-900 focus:ring-blue-900"
                />
                <span className="text-xs font-bold text-slate-800">
                  Marquer comme événement d'importance majeure (Badge rouge)
                </span>
              </label>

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
                  className="px-4 py-2 bg-[#0A2540] text-white rounded-lg text-xs font-bold hover:bg-blue-900 transition-colors"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
