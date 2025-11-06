import { CaseDigest } from '@/types/case-digest';

const STORAGE_KEY = 'case-digests';

export const storage = {
  getAll: (): CaseDigest[] => {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  getById: (id: string): CaseDigest | null => {
    const digests = storage.getAll();
    return digests.find(d => d.id === id) || null;
  },

  save: (digest: CaseDigest): void => {
    if (typeof window === 'undefined') return;
    try {
      const digests = storage.getAll();
      const index = digests.findIndex(d => d.id === digest.id);
      
      if (index >= 0) {
        digests[index] = { ...digest, updatedAt: new Date().toISOString() };
      } else {
        digests.push(digest);
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(digests));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  delete: (id: string): void => {
    if (typeof window === 'undefined') return;
    try {
      const digests = storage.getAll();
      const filtered = digests.filter(d => d.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting from localStorage:', error);
    }
  },

  clear: (): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};
