import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

import { deleteCurrentUser, fetchCurrentUser, updateCurrentUser, type UserProfile } from '@/services/user-api';

export type UserProfileContextValue = {
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  update: (payload: Partial<Omit<UserProfile, 'id'>>) => Promise<void>;
  remove: () => Promise<void>;
};

const UserProfileContext = createContext<UserProfileContextValue | undefined>(undefined);

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const u = await fetchCurrentUser();
      setUser(u);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('Erreur lors du chargement du profil');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const update = async (payload: Partial<Omit<UserProfile, 'id'>>) => {
    setIsLoading(true);
    setError(null);
    try {
      const updated = await updateCurrentUser(payload);
      setUser(updated);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('Erreur lors de la mise à jour du profil');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const remove = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await deleteCurrentUser();
      setUser(null);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('Erreur lors de la suppression du compte');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const value: UserProfileContextValue = {
    user,
    isLoading,
    error,
    refresh,
    update,
    remove,
  };

  return <UserProfileContext.Provider value={value}>{children}</UserProfileContext.Provider>;
}

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) {
    throw new Error('useUserProfile must be used within UserProfileProvider');
  }
  return ctx;
}
