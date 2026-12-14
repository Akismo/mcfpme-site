const nombre = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Montant en francs CFA : séparateurs de milliers de la locale fr-FR (espace
 * fine insécable) puis « FCFA », séparés par une espace insécable pour que le
 * montant ne soit jamais coupé en fin de ligne. Le symbole « F CFA » produit
 * par Intl avec la devise XOF n'est pas celui utilisé sur le site.
 */
export const formatCFA = (amount: number | string): string => {
  const value = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (Number.isNaN(value)) return '0\u00a0FCFA';

  return `${nombre.format(value)}\u00a0FCFA`;
};
