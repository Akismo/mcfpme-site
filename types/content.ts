export interface Actualite {
  date: string;
  titre: string;
  resume: string;
  contenu?: string;
  image?: string;
  lien?: string;
}

export interface Activite {
  image: string;
  legende?: string;
  ordre?: number;
}

export interface Video {
  titre: string;
  url: string;
  description?: string;
  poster?: string;
  chaine?: string;
}

export interface Partenaire {
  nom: string;
  logo?: string;
  url?: string;
}

export interface AxeStrategique {
  titre: string;
  texte: string;
}

export interface PlanStrategique {
  periode: string;
  titre: string;
  chapeau: string;
  image?: string;
  legendeImage?: string;
  axes?: AxeStrategique[];
}
