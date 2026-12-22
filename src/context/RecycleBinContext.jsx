import { RecycleBinContext } from './useRecycleBinState';

export function RecycleBinProvider({ children, value }) {
  return (
    <RecycleBinContext.Provider value={value}>
      {children}
    </RecycleBinContext.Provider>
  );
}
