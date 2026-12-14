import type {
  Activite,
  Actualite,
  Partenaire,
  PlanStrategique,
  Video,
} from '../types/content.ts';

/**
 * Contenus éditoriaux gérés dans /admin (Decap CMS).
 * Les fichiers JSON vivent dans content/ ; ils sont lus au build.
 */
const actualites = import.meta.glob('../content/actualites/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Actualite>;

const activites = import.meta.glob('../content/activites/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Activite>;

const videos = import.meta.glob('../content/videos/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Video>;

const partenaires = import.meta.glob('../content/partenaires/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Partenaire>;

const plan = import.meta.glob('../content/plan-strategique.json', {
  eager: true,
  import: 'default',
}) as Record<string, PlanStrategique>;

const parDateDesc = (a: Actualite, b: Actualite) => b.date.localeCompare(a.date);

export const ACTUALITES: Actualite[] = Object.values(actualites).sort(parDateDesc);

export const ACTIVITES: Activite[] = Object.values(activites).sort(
  (a, b) => (a.ordre ?? 99) - (b.ordre ?? 99),
);

export const VIDEOS: Video[] = Object.values(videos);

export const PARTENAIRES: Partenaire[] = Object.values(partenaires).sort((a, b) =>
  a.nom.localeCompare(b.nom, 'fr'),
);

export const PLAN_STRATEGIQUE: PlanStrategique | null =
  Object.values(plan)[0] ?? null;
