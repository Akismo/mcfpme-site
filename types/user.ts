export interface ContactMessage {
  id?: string;
  fullName: string;
  contact: string;
  subject: string;
  message: string;
  createdAt?: string;
}

export interface Member {
  id: string;
  fullName: string;
  memberType: 'particulier' | 'entreprise' | 'cooperative';
  joinedAt: string;
}