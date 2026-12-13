import React, { useMemo, useState } from 'react';
import { formatCFA } from '../../../utils/formatCurrency.ts';
import { Container } from '../../layout/Container.tsx';
import { ButtonLink } from '../../ui/ButtonLink.tsx';
import { SectionHeading } from '../../ui/SectionHeading.tsx';

/**
 * Hypothèse de calcul affichée à l’utilisateur : taux annuel fixe de 12 %,
 * hors frais de dossier et assurance. Ce n’est PAS un taux proposé par la
 * MCF-PME : valeur illustrative à remplacer par le barème validé.
 */
const TAUX_ANNUEL = 0.12;
const TAUX_AFFICHE = `${Math.round(TAUX_ANNUEL * 100)} %`;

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
    <section aria-labelledby="simulateur-titre" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading id="simulateur-titre" title="Estimez votre mensualité" className="mb-12">
          <p>
            Ajustez le montant et la durée : le calcul se met à jour immédiatement, sans
            engagement et sans transmission de vos données.
          </p>
        </SectionHeading>

        <div className="mcf-card grid grid-cols-1 gap-10 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:p-10">
          <div>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <label htmlFor="simulateur-montant" className="text-sm font-semibold text-ink">
                Montant du crédit
              </label>
              <output
                htmlFor="simulateur-montant"
                aria-live="off"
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
              className="mcf-target w-full cursor-pointer"
            />

            <div
              id="simulateur-montant-bornes"
              className="mt-1 flex justify-between text-xs text-body tabular-nums"
            >
              <span>{formatCFA(MONTANT_MIN)}</span>
              <span>{formatCFA(MONTANT_MAX)}</span>
            </div>

            <fieldset className="mt-10">
              <legend className="mb-3 text-sm font-semibold text-ink">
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
                    <span className="inline-flex min-h-[44px] min-w-[76px] items-center justify-center rounded border border-line px-4 text-sm font-semibold text-body tabular-nums transition-colors hover:border-brand peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                      {mois} mois
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <p className="mt-10 border-t border-line pt-5 text-sm leading-relaxed text-body">
              <span className="font-semibold text-ink">Hypothèse de calcul :</span> taux annuel
              fixe de <span className="tabular-nums">{TAUX_AFFICHE}</span>, hors frais de dossier
              et d’assurance. Ce taux est un exemple ; il ne constitue pas une offre de la
              MCF-PME.
            </p>
          </div>

          <div className="flex flex-col rounded-md border border-line bg-surface p-5 sm:p-8">
            <p className="text-sm font-semibold text-body">Mensualité estimée</p>

            <div aria-live="polite" aria-atomic="true">
              <p className="mt-4 font-display text-5xl leading-none text-ink tabular-nums sm:text-6xl">
                {formatCFA(Math.round(mensualite))}
              </p>
              <p className="mt-2 text-sm text-body tabular-nums">
                par mois, pendant {duree} mois, pour {formatCFA(montant)} empruntés
              </p>
            </div>

            <dl className="mt-8 space-y-3 border-t border-ink/15 pt-6 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-body">Montant emprunté</dt>
                <dd className="font-semibold text-ink tabular-nums">{formatCFA(montant)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-body">Durée</dt>
                <dd className="font-semibold text-ink tabular-nums">{duree} mois</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-body">Coût du crédit (intérêts)</dt>
                <dd className="font-semibold text-ink tabular-nums">
                  {formatCFA(Math.round(coutTotal))}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-body">Montant total remboursé</dt>
                <dd className="font-semibold text-ink tabular-nums">
                  {formatCFA(Math.round(totalRembourse))}
                </dd>
              </div>
            </dl>

            <p className="mt-8 text-sm leading-relaxed text-body">
              Estimation indicative, non contractuelle. Les conditions définitives sont fixées
              après étude du dossier.
            </p>

            <ButtonLink to="/contact" variant="primary" className="mt-6 self-start">
              Parler de ce projet à l’agence
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
};
