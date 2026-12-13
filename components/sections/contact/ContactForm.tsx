import React, { useState } from 'react';
import { Container } from '../../layout/Container.tsx';
import { SITE_CONFIG } from '../../../constants/site.ts';
import { isValidEmail } from '../../../utils/validators.ts';

type Statut = 'idle' | 'erreur' | 'pret';

/**
 * Formulaire de contact sans back-end : la soumission compose un e-mail
 * prérempli et l'ouvre dans le client de messagerie du visiteur.
 * Aucun faux « message envoyé » : tant que l'API n'existe pas, on ne prétend rien.
 */
export const ContactForm: React.FC = () => {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [sujet, setSujet] = useState('Demande d\'information');
  const [message, setMessage] = useState('');
  const [statut, setStatut] = useState<Statut>('idle');
  const [erreur, setErreur] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErreur(null);

    if (!nom.trim()) {
      setErreur('Merci d’indiquer votre nom.');
      setStatut('erreur');
      return;
    }
    if (!isValidEmail(email)) {
      setErreur('Cette adresse e-mail ne semble pas valide.');
      setStatut('erreur');
      return;
    }
    if (message.trim().length < 20) {
      setErreur('Merci de détailler votre demande (20 caractères minimum).');
      setStatut('erreur');
      return;
    }

    const corps = [
      `Nom : ${nom}`,
      `E-mail : ${email}`,
      '',
      message,
    ].join('\n');

    const lien = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `[Site] ${sujet} — ${nom}`
    )}&body=${encodeURIComponent(corps)}`;

    window.location.href = lien;
    setStatut('pret');
  };

  const champ =
    'w-full px-5 py-4 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#267C3C] focus:border-[#267C3C]';

  return (
    <section className="py-24 bg-gray-50">
      <Container>
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-[#267C3C] mb-4 text-center">
            Écrivez-nous
          </h2>
          <p className="text-gray-600 text-center mb-10">
            Décrivez votre besoin : financement, ouverture de compte ou demande d'information.
            Nous répondons sous un jour ouvré.
          </p>

          <form onSubmit={handleSubmit} noValidate className="bg-white p-8 md:p-10 rounded-2xl border border-gray-200 shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nom" className="block text-sm font-bold text-gray-900 mb-2">
                  Nom et prénom <span className="text-[#B45309]">*</span>
                </label>
                <input
                  id="nom"
                  name="nom"
                  type="text"
                  autoComplete="name"
                  required
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className={champ}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                  E-mail <span className="text-[#B45309]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={champ}
                />
              </div>
            </div>

            <div>
              <label htmlFor="sujet" className="block text-sm font-bold text-gray-900 mb-2">
                Objet
              </label>
              <select
                id="sujet"
                name="sujet"
                value={sujet}
                onChange={(e) => setSujet(e.target.value)}
                className={champ}
              >
                <option>Demande d'information</option>
                <option>Demande de crédit</option>
                <option>Ouverture de compte</option>
                <option>Réclamation</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
                Votre message <span className="text-[#B45309]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={champ}
              />
            </div>

            {erreur && (
              <p role="alert" className="text-sm font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                {erreur}
              </p>
            )}

            {statut === 'pret' && (
              <p role="status" className="text-sm font-semibold text-[#267C3C] bg-[#D8E9DF] border border-[#267C3C]/20 rounded-xl px-4 py-3">
                Votre logiciel de messagerie s'ouvre avec le message prérempli. S'il ne s'ouvre pas,
                écrivez directement à {SITE_CONFIG.email}.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#B45309] text-white font-black text-sm uppercase tracking-widest hover:bg-[#92400E] transition-colors"
            >
              Préparer le message
            </button>

            <p className="text-xs text-gray-500 text-center">
              Ce formulaire prépare un e-mail dans votre logiciel de messagerie : aucune donnée
              n'est enregistrée sur ce site.
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
};
