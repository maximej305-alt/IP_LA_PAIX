import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Tag, 
  AlertCircle, 
  Award, 
  ChevronRight,
  Filter
} from 'lucide-react';
import { SchoolEvent, EventCategory } from '../types';

interface EventsSectionProps {
  events: SchoolEvent[];
}

export const EventsSection: React.FC<EventsSectionProps> = ({ events }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categoryLabels: Record<EventCategory, { label: string; badge: string }> = {
    compositions: { label: 'Compositions', badge: 'bg-red-50 text-red-700 border-red-200' },
    examens: { label: 'Examens Blancs / Officiels', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
    semaine_technique: { label: 'Semaine Technique', badge: 'bg-blue-50 text-blue-800 border-blue-200' },
    reunions: { label: 'Réunions Parents / Conseil', badge: 'bg-purple-50 text-purple-800 border-purple-200' },
    competitions: { label: 'Compétitions & Sports', badge: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    ceremonies: { label: 'Cérémonies & Prix', badge: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
    vacances: { label: 'Congés & Vacances', badge: 'bg-teal-50 text-teal-800 border-teal-200' },
    autre: { label: 'Autre Événement', badge: 'bg-slate-50 text-slate-700 border-slate-200' },
  };

  const filteredEvents = events.filter((evt) => {
    if (selectedCategory !== 'ALL' && evt.category !== selectedCategory) return false;
    return true;
  });

  return (
    <section id="evenements" className="py-16 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-1.5">
              <CalendarIcon className="w-4 h-4 text-[#F27D26]" />
              <span>Agenda Institutionnel & Pédagogique</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A365D]">
              Événements & Calendrier Scolaire
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Dates clés des évaluations, soutenances, semaines techniques et rencontres avec les familles.
            </p>
          </div>

          {/* Filter */}
          <div className="flex items-center space-x-1.5 bg-white p-1 rounded-lg border border-slate-200 overflow-x-auto no-scrollbar shadow-2xs">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-[#1A365D] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tous ({events.length})
            </button>
            <button
              onClick={() => setSelectedCategory('compositions')}
              className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'compositions'
                  ? 'bg-red-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Compositions
            </button>
            <button
              onClick={() => setSelectedCategory('semaine_technique')}
              className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'semaine_technique'
                  ? 'bg-[#1A365D] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semaine Technique
            </button>
            <button
              onClick={() => setSelectedCategory('examens')}
              className={`px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'examens'
                  ? 'bg-[#F27D26] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Examens
            </button>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredEvents.map((evt) => {
            const catInfo = categoryLabels[evt.category] || categoryLabels.autre;
            const dateObj = new Date(evt.date);
            const dayNum = dateObj.getDate();
            const monthStr = dateObj.toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase();
            const yearNum = dateObj.getFullYear();

            return (
              <div
                key={evt.id}
                id={`event-card-${evt.id}`}
                className="bg-white rounded-lg border border-slate-200 p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex items-start space-x-4"
              >
                {/* Date Badge */}
                <div className="w-16 h-18 rounded bg-[#1A365D] text-white flex flex-col items-center justify-center shrink-0 border border-[#F27D26]/40 shadow-xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F27D26] leading-none">
                    {monthStr}
                  </span>
                  <span className="text-2xl font-black leading-none my-0.5">
                    {dayNum}
                  </span>
                  <span className="text-[9px] text-slate-300 font-semibold leading-none">
                    {yearNum}
                  </span>
                </div>

                {/* Event Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5 gap-2">
                    <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold border ${catInfo.badge}`}>
                      {catInfo.label}
                    </span>
                    {evt.isImportant && (
                      <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider animate-pulse">
                        ● Important
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-[#1A365D] leading-snug mb-1">
                    {evt.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                    {evt.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      {evt.time}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      {evt.location}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
