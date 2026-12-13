/**
 * Génère les trois PDF « modèles de travail » de public/documents/ :
 *   - formulaire-demande-credit.pdf
 *   - modele-lettre-demande-credit.pdf
 *   - formulaire-ouverture-compte.pdf
 *
 * HORS BUILD : ce script n'est pas exécuté par `npm run build` et n'ajoute
 * aucune dépendance. Il écrit des PDF 1.4 à la main (polices Helvetica
 * standard, sans compression) avec Node seul :
 *
 *   node scripts/generate-pdfs.mjs
 *
 * Chaque document tient sur une seule page A4 et porte en pied de page la
 * mention « MODÈLE DE TRAVAIL — NON VALIDÉ PAR LA MCF-PME ». Le script échoue
 * si le contenu dépasse la zone utile. Le PDF « lettre-demande-credit.pdf »
 * (page vierge d'origine) n'est jamais touché.
 *
 * Après régénération, recalculer les tailles affichées dans
 * components/pages/Downloads.tsx (1 Ko = 1 024 octets).
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'documents');
const W = 595.28;
const H = 841.89;
const MARGIN = 50;
const FOOTER_TOP = 770;

const GREEN = [0.149, 0.486, 0.235];
const INK = [0.067, 0.094, 0.153];
const BODY = [0.294, 0.333, 0.388];
const RULE = [0.42, 0.447, 0.502];
const WARN_TEXT = [0.45, 0.2, 0];
const WARN_FILL = [1, 0.957, 0.898];

const WARNING = 'MODÈLE DE TRAVAIL — NON VALIDÉ PAR LA MCF-PME';
const WARNING_NOTE =
  "Document établi à partir du guide de constitution du dossier. Demandez à l'agence la version en vigueur.";

const CP1252 = { '—': 0x97, '’': 0x92, '–': 0x96, '«': 0xab, '»': 0xbb };
const encode = (s) =>
  [...s]
    .map((ch) => {
      const code = CP1252[ch] ?? ch.charCodeAt(0);
      if (code > 255) throw new Error(`Caractère non supporté : ${ch}`);
      const b = String.fromCharCode(code);
      return b === '(' || b === ')' || b === '\\' ? `\\${b}` : b;
    })
    .join('');

const num = (n) => Number(n.toFixed(2));
const color = (c, stroke = false) => `${c.join(' ')} ${stroke ? 'RG' : 'rg'}`;

class Page {
  constructor() {
    this.ops = [];
  }
  text(x, top, size, str, { bold = false, col = INK } = {}) {
    const y = H - top - size;
    this.ops.push(
      `${color(col)} BT /${bold ? 'F2' : 'F1'} ${size} Tf ${num(x)} ${num(y)} Td (${encode(str)}) Tj ET`,
    );
    // Garde-fou : largeur approximative (Helvetica), la page ne doit pas déborder.
    const est = [...str].reduce((a, ch) => a + size * (/[A-ZÀ-Ý—]/.test(ch) ? 0.68 : /[ .,;:'’]/.test(ch) ? 0.28 : 0.52), 0);
    if (x + est > W - MARGIN + 4) throw new Error(`Ligne trop longue (~${Math.round(x + est)}) : ${str}`);
  }
  line(x1, top1, x2, top2, col = RULE, width = 0.7) {
    this.ops.push(`${color(col, true)} ${width} w ${num(x1)} ${num(H - top1)} m ${num(x2)} ${num(H - top2)} l S`);
  }
  rect(x, top, w, h, { stroke = RULE, fill = null, width = 0.7 } = {}) {
    const y = H - top - h;
    const paint = fill ? 'B' : 'S';
    this.ops.push(
      `${fill ? color(fill) : ''} ${color(stroke, true)} ${width} w ${num(x)} ${num(y)} ${num(w)} ${num(h)} re ${paint}`,
    );
  }
  footer() {
    const top = FOOTER_TOP;
    this.rect(MARGIN, top, W - 2 * MARGIN, 46, { stroke: WARN_TEXT, fill: WARN_FILL, width: 1 });
    this.text(MARGIN + 12, top + 9, 10.5, WARNING, { bold: true, col: WARN_TEXT });
    this.text(MARGIN + 12, top + 27, 8, WARNING_NOTE, { col: WARN_TEXT });
  }
}

class Cursor {
  constructor(page, top) {
    this.page = page;
    this.top = top;
  }
  advance(n) {
    this.top += n;
    if (this.top > FOOTER_TOP - 8) throw new Error(`Contenu trop long : ${this.top} > ${FOOTER_TOP - 8}`);
  }
  title(title, subtitle) {
    this.page.text(MARGIN, this.top, 18, title, { bold: true, col: GREEN });
    this.advance(24);
    this.page.text(MARGIN, this.top, 9, subtitle, { col: BODY });
    this.advance(18);
  }
  section(label) {
    this.advance(6);
    this.page.text(MARGIN, this.top, 10, label, { bold: true, col: GREEN });
    this.advance(14);
    this.page.line(MARGIN, this.top, W - MARGIN, this.top, [0.898, 0.906, 0.922]);
    this.advance(4);
  }
  /** Rangée de champs : un champ pleine largeur ou deux demi-largeurs. */
  row(...labels) {
    const colW = (W - 2 * MARGIN - 25) / 2;
    labels.forEach((label, i) => {
      const x = labels.length === 1 ? MARGIN : MARGIN + i * (colW + 25);
      const w = labels.length === 1 ? W - 2 * MARGIN : colW;
      this.page.text(x, this.top, 8.5, label, { col: BODY });
      this.page.line(x, this.top + 24, x + w, this.top + 24);
    });
    this.advance(32);
  }
  checks(items, perRow = 4) {
    const colW = (W - 2 * MARGIN) / perRow;
    items.forEach((label, i) => {
      const x = MARGIN + (i % perRow) * colW;
      const top = this.top + Math.floor(i / perRow) * 18;
      this.page.rect(x, top, 9, 9);
      this.page.text(x + 15, top, 9, label);
    });
    this.advance(Math.ceil(items.length / perRow) * 18 + 4);
  }
}

function build(page, title) {
  page.footer();
  const content = page.ops.join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>`,
    `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Title (${title.replace(/[^\x20-\x7e]/g, '')}) /Producer (scripts/generate-pdfs.mjs) >>`,
  ];
  let out = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offsets = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(out, 'latin1'));
    out += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = Buffer.byteLength(out, 'latin1');
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((o) => {
    out += `${String(o).padStart(10, '0')} 00000 n \n`;
  });
  out += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}

function creditForm() {
  const page = new Page();
  const c = new Cursor(page, 46);
  c.title('Document unique de demande de crédit', 'Formulaire à remplir pour toute demande de financement auprès de la MCF-PME.');
  c.section('DEMANDEUR');
  c.row('Nom et prénoms');
  c.row('Date de naissance', "Pièce d'identité (type et numéro)");
  c.row('Téléphone', 'Adresse électronique');
  c.section('ENTREPRISE');
  c.row('Raison sociale');
  c.row('Numéro RCCM', 'Activité principale');
  c.row("Secteur d'activité", 'Ancienneté');
  c.section('DEMANDE');
  c.row('Montant sollicité (FCFA)', 'Durée souhaitée (mois)');
  c.row('Objet du financement');
  page.text(MARGIN, c.top, 8.5, 'Type de crédit', { col: BODY });
  c.advance(14);
  c.checks(['Ligne de crédit', 'Avance sur facture', 'Bon de commande', 'Fonds de roulement', 'Crédit AGR']);
  c.section('GARANTIES PROPOSÉES');
  c.row('Nature de la garantie', 'Valeur estimée (FCFA)');
  c.advance(2);
  page.text(MARGIN, c.top, 8, "Je certifie l'exactitude des informations fournies.", { col: BODY });
  c.advance(14);
  page.text(MARGIN, c.top, 8.5, 'Date et signature du demandeur', { col: BODY });
  page.rect(MARGIN, c.top + 12, 230, 38);
  c.advance(56);
  return build(page, 'Document unique de demande de credit - modele de travail');
}

function letter() {
  const page = new Page();
  const c = new Cursor(page, 46);
  page.text(350, c.top, 10, 'Abidjan, le ....................');
  c.advance(40);
  page.text(MARGIN, c.top, 10, "À l'attention de la Direction générale");
  c.advance(14);
  page.text(MARGIN, c.top, 10, 'MCF-PME');
  c.advance(34);
  page.text(MARGIN, c.top, 10, 'Objet : demande de crédit', { bold: true });
  c.advance(34);
  page.text(MARGIN, c.top, 10, 'Madame, Monsieur,');
  c.advance(28);
  const body = [
    'Je soussigné(e) ..................................................., agissant en qualité de',
    "...................................................... de l'entreprise ..............................................,",
    'immatriculée au RCCM sous le numéro ................................, sollicite auprès de la MCF-PME',
    "un crédit d'un montant de ................................ FCFA, destiné à",
    '.......................................................................................................................................',
    '',
    'Durée de remboursement souhaitée : ................ mois. Je joins à la présente demande',
    "l'ensemble des pièces exigées par l'institution.",
    '',
    "Je me tiens à votre disposition pour tout complément d'information et vous prie d'agréer,",
    "Madame, Monsieur, l'expression de mes salutations distinguées.",
  ];
  for (const l of body) {
    if (l) page.text(MARGIN, c.top, 10, l);
    c.advance(19);
  }
  c.advance(40);
  page.text(350, c.top, 10, 'Signature et cachet', { bold: true });
  page.rect(350, c.top + 16, 195, 90);
  c.advance(112);
  return build(page, 'Modele de lettre de demande de credit - modele de travail');
}

function accountForm() {
  const page = new Page();
  const c = new Cursor(page, 46);
  c.title("Document unique d'ouverture de compte mutualiste", "Formulaire d'identité et de situation à remplir pour ouvrir un compte à la MCF-PME.");
  c.section('IDENTITÉ DU DEMANDEUR');
  c.row('Nom et prénoms');
  c.row('Date et lieu de naissance', 'Nationalité');
  c.row("Pièce d'identité (type et numéro)", "Date d'expiration");
  c.row('Situation matrimoniale', 'Profession');
  c.section('COORDONNÉES');
  c.row('Téléphone', 'Adresse électronique');
  c.row('Adresse du domicile');
  c.section('TYPE DE COMPTE');
  c.checks(['Compte particulier', 'Compte entreprise', 'Association / coopérative'], 3);
  page.text(MARGIN, c.top, 8.5, "Personne morale : raison sociale, numéro RCCM et pièce d'identité du représentant légal.", { col: BODY });
  c.advance(18);
  c.section('PIÈCES REMISES');
  c.checks(["Copie de la pièce d'identité", 'Justificatif de domicile', "Photo d'identité", 'RCCM et DFE (entreprise)'], 2);
  c.advance(8);
  page.text(MARGIN, c.top, 8.5, 'Date et signature', { col: BODY });
  page.text(300, c.top, 8.5, "Réservé à l'agence : visa et date", { col: BODY });
  page.rect(MARGIN, c.top + 12, 215, 40);
  page.rect(300, c.top + 12, 245, 40);
  c.advance(58);
  return build(page, "Document unique d'ouverture de compte - modele de travail");
}

const files = {
  'formulaire-demande-credit.pdf': creditForm,
  'modele-lettre-demande-credit.pdf': letter,
  'formulaire-ouverture-compte.pdf': accountForm,
};

for (const [name, make] of Object.entries(files)) {
  const pdf = make();
  writeFileSync(join(OUT, name), pdf);
  console.log(`${name}: ${pdf.length} octets`);
}
