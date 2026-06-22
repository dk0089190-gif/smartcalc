import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Calculation, Favorite } from '../types';

interface StorageContextType {
  history: Calculation[];
  favorites: Favorite[];
  addToHistory: (calc: Omit<Calculation, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
  addFavorite: (fav: Omit<Favorite, 'id'>) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (type: string) => boolean;
}

const StorageContext = createContext<StorageContextType | undefined>(undefined);

export function StorageProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<Calculation[]>(() => {
    const saved = localStorage.getItem('calculatorhub-history');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState<Favorite[]>(() => {
    const saved = localStorage.getItem('calculatorhub-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('calculatorhub-history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('calculatorhub-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToHistory = useCallback((calc: Omit<Calculation, 'id' | 'timestamp'>) => {
    setHistory((prev) => [
      { ...calc, id: crypto.randomUUID(), timestamp: Date.now() },
      ...prev.slice(0, 49),
    ]);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const addFavorite = useCallback((fav: Omit<Favorite, 'id'>) => {
    setFavorites((prev) => [...prev, { ...fav, id: crypto.randomUUID() }]);
  }, []);

  const removeFavorite = useCallback((id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const isFavorite = useCallback(
    (type: string) => favorites.some((f) => f.type === type),
    [favorites]
  );

  return (
    <StorageContext.Provider
      value={{
        history,
        favorites,
        addToHistory,
        clearHistory,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </StorageContext.Provider>
  );
}

export function useStorage() {
  const context = useContext(StorageContext);
  if (!context) {
    throw new Error('useStorage must be used within StorageProvider');
  }
  return context;
}
