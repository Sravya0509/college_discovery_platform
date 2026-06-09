'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CompareCollege {
  id: string;
  name: string;
  logoImage: string;
  location: string;
  fees: number;
  rating: number;
  highestPackage: number;
  medianPackage: number;
}

interface CompareContextType {
  compareList: CompareCollege[];
  addToCompare: (college: CompareCollege) => boolean;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isInCompare: (id: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [compareList, setCompareList] = useState<CompareCollege[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('college_compare_list');
    if (saved) {
      try {
        setCompareList(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse compare list', e);
      }
    }
  }, []);

  const saveToStorage = (list: CompareCollege[]) => {
    localStorage.setItem('college_compare_list', JSON.stringify(list));
  };

  const addToCompare = (college: CompareCollege): boolean => {
    if (compareList.some((c) => c.id === college.id)) {
      return false; // Already in compare
    }
    if (compareList.length >= 3) {
      alert('You can compare a maximum of 3 colleges at a time.');
      return false;
    }
    const newList = [...compareList, college];
    setCompareList(newList);
    saveToStorage(newList);
    return true;
  };

  const removeFromCompare = (id: string) => {
    const newList = compareList.filter((c) => c.id !== id);
    setCompareList(newList);
    saveToStorage(newList);
  };

  const clearCompare = () => {
    setCompareList([]);
    localStorage.removeItem('college_compare_list');
  };

  const isInCompare = (id: string): boolean => {
    return compareList.some((c) => c.id === id);
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};
