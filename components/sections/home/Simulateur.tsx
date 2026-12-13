import React, { useMemo, useState } from 'react';
import { formatCFA } from '../../../utils/formatCurrency.ts';
import { Container } from '../../layout/Container.tsx';
import { Reveal } from '../../ui/Reveal.tsx';

/**
 * Hypothèse de calcul affichée à l'utilisateur : taux annuel fixe de 12 %,
 * hors frais de dossier et assurance. Ce n'est pas une offre commerciale.
 */
const TAUX_ANNUEL = 0.12;

const MONTANT_MIN = 500_000;
const MONTANT_MAX = 25_000_000;
const MONTANT_PAS = 500_000;
const MONTANT_DEFAUT = 5_000_000;

const DUREES = [6, 12, 18, 24, 36];
const DUREE_DEFAUT = 24;

/** Mensualité constante : M × i / (1 − (1 + i)^−n), avec i = taux annuel / 12. */
const calculerMensualite = (capital: number, mois: number): number => {
  const tauxMensuel = TAUX_ANNUEL / 12;
  return (capital * tauxMensuel) / (1 - Math.pow(1 + tauxMensuel, -mois));
};

export const Simulateur: React.FC = () => {
  const [montant, setMontant] = useState(MONTANT_DEFAUT);
  const [duree, setDuree] = useState(DUREE_DEFAUT);

  const { mensualite, coutTotal, totalRembourse } = useMemo(() => {
    const mensualiteCalculee = calculerMensualite(montant, duree);
    const total = mensualiteCalculee * duree;
    return {
      mensualite: mensualiteCalculee,
      coutTotal: total - montant,
      totalRembourse: total,
    };
  }, [montant, duree]);

  return (
    <section className="py-24 lg:py-32 bg-white">
      <Container>
        <Reveal>
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-4xl md:text-5xl text-brand leading-[1.1] mb-5">
              Estimez votre mensualité
            </h2>
            <p className="text-[#4B5563] text-lg leading-relaxed">
              Ajustez le montant et la durée : le calcul s'actualise immédiatement, sans engagement
              et sans transmission de vos données.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mcf-card grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-10 lg:gap-14 p-6 sm:p-8 lg:p-10">
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <label htmlFor="simulateur-montant" className="text-sm font-semibold text-ink">
                  Montant du crédit
                </label>
                <output
                  htmlFor="simulateur-montant"
                  className="text-base font-semibold text-ink tabular-nums"
                >
                  {formatCFA(montant)}
                </output>
              </div>

              <input
                id="simulateur-montant"
                type="range"
                min={MONTANT_MIN}
                max={MONTANT_MAX}
                step={MONTANT_PAS}
                value={montant}
                onChange={(event) => setMontant(Number(event.target.value))}
                aria-valuetext={formatCFA(montant)}
                aria-describedby="simulateur-montant-bornes"
                className="w-full cursor-pointer"
              />

              <div
                id="simulateur-montant-bornes"
                className="flex justify-between text-xs text-[#4B5563] mt-2"
              >
                <span>{formatCFA(MONTANT_MIN)}</span>
                <span>{formatCFA(MONTANT_MAX)}</span>
              </div>

              <fieldset className="mt-10">
                <legend className="text-sm font-semibold text-ink mb-3">
                  Durée de remboursement
                </legend>
                <div className="flex flex-wrap gap-2">
                  {DUREES.map((mois) => (
                    <label key={mois} className="cursor-pointer">
                      <input
                        type="radio"
                        name="simulateur-duree"
                        value={mois}
                        checked={duree === mois}
                        onChange={() => setDuree(mois)}
                        className="peer sr-only"
                      />
                      <span className="inline-flex min-h-[44px] min-w-[76px] items-center justify-center rounded border border-line px-4 text-sm font-semibold text-[#4B5563] transition-colors hover:border-brand peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                        {mois} mois
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <p className="mt-10 pt-5 border-t border-line text-xs text-[#4B5563] leading-relaxed">
                Hypothèse de calcul : taux annuel fixe de 12 %, hors frais de dossier et
                d'assurance.
              </p>
            </div>

            <div className="flex flex-col rounded-md border border-line bg-surface p-6 sm:p-8">
              <p className="text-sm font-semibold text-[#4B5563]">Mensualité estimée</p>
              <p
                aria-live="polite"
                aria-atomic="true"
                className="font-display text-5xl sm:text-6xl text-ink leading-none mt-4 tabular-nums"
              >
                {formatCFA(Math.round(mensualite))}
              </p>
              <p className="text-xs text-[#4B5563] mt-2">
                par mois, pendant {duree} mois
              </p>

              <dl className="mt-8 pt-6 border-t border-line space-y-3 text-sm">
                <div className="flex justify-between items-baseline gap-4">
                  <dt className="text-[#4B5563]">Montant emprunté</dt>
                  <dd className="font-semibold text-ink tabular-nums">{formatCFA(montant)}</dd>
                </div>
                <div className="flex justify-between items-baseline gap-4">
                  <dt className="text-[#4B5563]">Durée</dt>
                  <dd className="font-semibold text-ink tabular-nums">{duree} mois</dd>
                </div>
                <div className="flex justify-between items-baseline gap-4">
                  <dt className="text-[#4B5563]">Coût total du crédit</dt>
                  <dd className="font-semibold text-ink tabular-nums">
                    {formatCFA(Math.round(coutTotal))}
                  </dd>
                </div>
                <div className="flex justify-between items-baseline gap-4">
                  <dt className="text-[#4B5563]">Montant total remboursé</dt>
                  <dd className="font-semibold text-ink tabular-nums">
                    {formatCFA(Math.round(totalRembourse))}
                  </dd>
                </div>
              </dl>

              <p className="mt-auto pt-8 text-xs text-[#4B5563] leading-relaxed">
                Estimation indicative, non contractuelle. Les conditions définitives sont fixées
                après étude du dossier.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
