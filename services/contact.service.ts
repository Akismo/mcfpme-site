import { api } from './api.ts';
import { ContactMessage } from '../types/user.ts';

export const contactService = {
  async sendMessage(message: ContactMessage) {
    return api.post('/contact', message);
  }
};