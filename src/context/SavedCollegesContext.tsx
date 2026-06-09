'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface SavedCollegesContextType {
  savedIds: string[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
}

const SavedCollegesContext = createContext<SavedCollegesContextType | undefined>(undefined);

export const SavedCollegesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('saved_colleges');
    if (saved) {
      try {
        setSavedIds(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved colleges', e);
      }
    }
  }, []);

  const toggleSave = (id: string) => {
    let nextSaved: string[];
    if (savedIds.includes(id)) {
      nextSaved = savedIds.filter((x) => x !== id);
    } else {
      nextSaved = [...savedIds, id];
    }
    setSavedIds(nextSaved);
    localStorage.setItem('saved_colleges', JSON.stringify(nextSaved));
  };

  const isSaved = (id: string): boolean => {
    return savedIds.includes(id);
  };

  return (
    <SavedCollegesContext.Provider value={{ savedIds, toggleSave, isSaved }}>
      {children}
    </SavedCollegesContext.Provider>
  );
};

export const useSavedColleges = () => {
  const context = useContext(SavedCollegesContext);
  if (!context) {
    throw new Error('useSavedColleges must be used within a SavedCollegesProvider');
  }
  return context;
};
