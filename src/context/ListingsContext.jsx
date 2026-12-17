import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';

// Crop listings created with the "Sell Your Crop" form.
// Saved in localStorage (no backend) and tied to the logged-in user's id.
const KEY = 'agri-listings';
const ListingsContext = createContext(null);

function load() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function ListingsProvider({ children }) {
  const { profile } = useAuth();
  const [allListings, setAllListings] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(allListings));
  }, [allListings]);

  const myListings = profile ? allListings.filter((l) => l.ownerId === profile.id) : [];

  const addListing = (data) => {
    if (!profile) return null;
    const listing = {
      ...data,
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      ownerId: profile.id,
      farmer: profile.name,
      status: 'Active',
      createdAt: new Date().toISOString(),
    };
    setAllListings((prev) => [listing, ...prev]);
    return listing;
  };

  return (
    <ListingsContext.Provider value={{ myListings, allListings, addListing }}>
      {children}
    </ListingsContext.Provider>
  );
}

export function useListings() {
  const context = useContext(ListingsContext);
  if (!context) throw new Error('useListings must be used inside <ListingsProvider>');
  return context;
}
