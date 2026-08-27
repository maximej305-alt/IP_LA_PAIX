import React from 'react';
import { 
  GraduationCap, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  FileSpreadsheet, 
  BookOpen, 
  Layers, 
  ExternalLink,
  Heart
} from 'lucide-react';
import { SchoolSettings } from '../types';

interface FooterProps {
  settings: SchoolSettings;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
  onOpenDocsSpec: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  onNavigate,
  onOpenAdmin,
  onOpenDocsSpec,
}) => {
  return (
    <footer className="bg-[#0D1F36] text-white border-t-2 border-[#F27D26]">
      {/* Top Footer with 4 Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-[#1A365D] text-white flex flex-col items-center justify-center font-black border border-blue-400/30">
                <GraduationCap className="w-5 h-5 text-white" />
                <span className="text-[8px] tracking-widest leading-none text-[#F27D26]">IPP</span>
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">{settings.name}</h4>
                <p className="text-[11px] text-blue-200 font-medium">{settings.acronym}</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Établissement polytechnique d'excellence technique et scientifique. Formations du second cycle secondaire (F1, F2, F3, F4, G2) et filières BTS.
            </p>

            <div className="pt-2 text-xs text-slate-300">
              <span className="block font-semibold text-white">Devise :</span>
              <span className="italic text-blue-200">{settings.motto}</span>
            </div>
          </div>

          {/* Column 2: Fast Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F27D26] mb-4 pb-1 border-b border-blue-900/80">
              Accès Rapide
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => onNavigate('accueil')} className="hover:text-[#F27D26] transition-colors cursor-pointer">
                  • Accueil (Haut de page)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('presentation')} className="hover:text-[#F27D26] transition-colors cursor-pointer">
                  • Présentation & Filières
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('communiques')} className="hover:text-[#F27D26] transition-colors cursor-pointer">
                  • Notes de Service & Communiqués
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('actualites')} className="hover:text-[#F27D26] transition-colors cursor-pointer">
                  • Actualités & Projets Techniques
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('evenements')} className="hover:text-[#F27D26] transition-colors cursor-pointer">
                  • Calendrier des Compositions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('documents')} className="hover:text-[#F27D26] transition-colors cursor-pointer">
                  • Espace Téléchargements & Règlements
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('notifications')} className="hover:text-[#F27D26] transition-colors cursor-pointer font-semibold text-blue-200">
                  • Centre de Notifications & Alertes (Bas de page)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Student & Exam Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F27D26] mb-4 pb-1 border-b border-blue-900/80">
              Espace Élèves & Familles
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button 
                  onClick={() => onNavigate('resultats')} 
                  className="font-bold text-white hover:text-[#F27D26] transition-colors flex items-center cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 mr-1 text-[#F27D26]" />
                  Consulter les Bulletins Trimestriels
                </button>
              </li>
              <li>
                <span className="text-slate-400">• Programme des Épreuves du BAC & BT</span>
              </li>
              <li>
                <span className="text-slate-400">• Stages en Entreprise & Fiches de Sécurité</span>
              </li>
              <li>
                <button onClick={onOpenDocsSpec} className="text-slate-300 hover:text-white transition-colors flex items-center mt-3 cursor-pointer">
                  <Layers className="w-3 h-3 mr-1 text-[#F27D26]" />
                  Documentation Architecture V1 (0 FCFA)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Secretariat & Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F27D26] mb-4 pb-1 border-b border-blue-900/80">
              Secrétariat & Permanence
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <p className="flex items-start">
                <MapPin className="w-3.5 h-3.5 mr-2 text-[#F27D26] shrink-0 mt-0.5" />
                <span>{settings.address}, {settings.city}</span>
              </p>
              <p className="flex items-center">
                <Phone className="w-3.5 h-3.5 mr-2 text-[#F27D26] shrink-0" />
                <span>{settings.phone.split('/')[0].trim()}</span>
              </p>
              <p className="flex items-center">
                <Mail className="w-3.5 h-3.5 mr-2 text-[#F27D26] shrink-0" />
                <span>{settings.email}</span>
              </p>
              <div className="pt-3">
                <button
                  onClick={onOpenAdmin}
                  className="w-full px-3 py-1.5 rounded-lg bg-[#1A365D] hover:bg-[#23487A] text-white text-xs font-bold border border-blue-400/30 flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>Accès Administration Scolaire</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-footer (Darkest Navy #071322) */}
      <div className="bg-[#071322] border-t border-blue-950 text-[11px] text-slate-400 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} {settings.name} ({settings.acronym}) — Tous droits réservés.
          </span>
          <span className="flex items-center">
            Prototype V1 Institutionnel (Objectif 0 FCFA) • Conçu pour l'IPP
          </span>
        </div>
      </div>
    </footer>
  );
};
