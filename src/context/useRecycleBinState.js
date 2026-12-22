import { createContext, useContext } from 'react';

export const RecycleBinContext = createContext(null);

export function useRecycleBinState() {
  const ctx = useContext(RecycleBinContext);
  if (!ctx) {
    throw new Error('useRecycleBinState must be used within RecycleBinProvider');
  }
  return ctx;
}
