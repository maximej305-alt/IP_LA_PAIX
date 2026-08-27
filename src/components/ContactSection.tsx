import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Building2, 
  MessageSquare,
  Globe
} from 'lucide-react';
import { SchoolSettings } from '../types';

interface ContactSectionProps {
  settings: SchoolSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ settings }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Parent d\'élève',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        role: 'Parent d\'élève',
        subject: '',
        message: '',
      });
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-[#F27D26] font-bold text-xs uppercase tracking-widest mb-1.5">
            <Building2 className="w-4 h-4 text-[#F27D26]" />
            <span>Service Accueil & Relations Extérieures</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A365D]">
            Nous Contacter & Accès au Campus
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Le secrétariat général et le service d'orientation sont à votre disposition pour toute information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Coordinates & Campus Details */}
          <div className="lg:col-span-5 bg-[#1A365D] text-white rounded-lg p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <div className="w-10 h-10 rounded bg-[#F27D26] text-white flex items-center justify-center font-black text-sm mb-4">
                IPP
              </div>
              <h3 className="text-xl font-bold text-white mb-1">
                {settings.name}
              </h3>
              <p className="text-xs text-slate-300 font-medium">
                {settings.slogan}
              </p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#F27D26] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Adresse du Campus :</strong>
                  <span>{settings.address}, {settings.city} ({settings.bp})</span>
                  <span className="block text-slate-400">{settings.country}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[#F27D26] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Lignes Téléphoniques :</strong>
                  <span>{settings.phone}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-[#F27D26] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Courrier Électronique :</strong>
                  <span>{settings.email}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-[#F27D26] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Heures d'Ouverture :</strong>
                  <span>{settings.openingHours}</span>
                </div>
              </div>
            </div>

            {/* Simulated Interactive Map Notice */}
            <div className="pt-4 border-t border-slate-700">
              <div className="bg-slate-800/80 p-3.5 rounded border border-slate-700 flex items-center space-x-3">
                <Globe className="w-6 h-6 text-[#F27D26] shrink-0" />
                <div className="text-xs">
                  <span className="font-bold text-white block">Plan d'Accès Sécurisé</span>
                  <span className="text-slate-400">Accès principal par le grand boulevard académique, parking visiteurs surveillé.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-lg p-6 sm:p-8 border border-slate-200 shadow-2xs">
            <h3 className="text-lg font-bold text-[#1A365D] mb-4 flex items-center">
              <MessageSquare className="w-4 h-4 text-[#F27D26] mr-2" />
              <span>Transmettre une Demande ou un Message</span>
            </h3>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <h4 className="text-base font-bold text-emerald-900">Message transmis avec succès !</h4>
                <p className="text-xs text-emerald-700 mt-1">
                  Le secrétariat de l'IPP a bien reçu votre message et vous répondra dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="form-contact-school">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nom et Prénoms <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex : M. Kouakou Bernard"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#F27D26] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Vous êtes :
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#F27D26] focus:outline-none"
                    >
                      <option value="Parent d'élève">Parent d'élève / Tuteur</option>
                      <option value="Élève">Élève de l'IPP</option>
                      <option value="Entreprise / Partenaire">Entreprise / Partenaire</option>
                      <option value="Autre">Visiteur / Autre</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Numéro de Téléphone
                    </label>
                    <input
                      type="tel"
                      placeholder="Ex : +225 07 00 00 00 00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#F27D26] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Adresse Courriel (Email)
                    </label>
                    <input
                      type="email"
                      placeholder="Ex : kouakou@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#F27D26] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Objet du message
                  </label>
                  <input
                    type="text"
                    placeholder="Ex : Renseignement inscription en Terminale F2 ou stage"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#F27D26] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Votre Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Rédigez votre demande ici..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:border-[#F27D26] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  id="btn-submit-contact"
                  className="w-full bg-[#F27D26] hover:bg-[#d96818] text-white font-bold py-2.5 px-4 rounded text-xs sm:text-sm transition-colors flex items-center justify-center space-x-2 shadow-2xs cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer la Demande au Secrétariat</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
