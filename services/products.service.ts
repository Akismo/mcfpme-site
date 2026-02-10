import { CREDIT_PRODUCTS, SAVINGS_PRODUCTS, ACCOUNT_TYPES } from '../constants/products.ts';
import { Product, AccountType } from '../types/product.ts';

export const productsService = {
  async getAllCredits(): Promise<Product[]> {
    return CREDIT_PRODUCTS.map((p, idx) => ({ 
      id: `cr-${idx}`, 
      title: p.title,
      description: p.desc,
      category: 'credits', 
      tag: p.tag 
    }));
  },
  
  async getAllSavings(): Promise<Product[]> {
    return SAVINGS_PRODUCTS.map((p, idx) => ({ 
      id: `sa-${idx}`, 
      title: p.title,
      description: p.desc,
      category: 'epargne' 
    }));
  },

  async getAccountTypes(): Promise<AccountType[]> {
    return ACCOUNT_TYPES.map((p, idx) => ({ 
      id: `acc-${idx}`, 
      category: 'comptes',
      title: p.profile,
      description: p.subtitle,
      minDeposit: p.min,
      subtitle: p.subtitle,
      benefits: p.benefits
    }));
  }
};