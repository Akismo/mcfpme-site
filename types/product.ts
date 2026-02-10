export type ProductCategory = 'credits' | 'epargne' | 'comptes';

export interface Product {
  id: string;
  title: string;
  description: string;
  category: ProductCategory;
  tag?: string;
}

export interface AccountType extends Product {
  minDeposit: number;
  subtitle: string;
  benefits: string[];
}