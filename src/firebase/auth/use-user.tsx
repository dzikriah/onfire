'use client';

import { Auth, onAuthStateChanged, User } from 'firebase/auth';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

import { useAuth, useFirestore } from '../provider';
import { Firestore } from 'firebase/firestore';

export type UserState = {
  user: User | null;
  isUserLoading: boolean;
};

export const UserContext = createContext<UserState & { firestore: Firestore | null, auth: Auth | null }>({
  user: null,
  isUserLoading: true,
  firestore: null,
  auth: null,
});

export const useUser = () => {
  const context = useContext(UserContext);

  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider.');
  }

  return context;
};

export function UserProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [isUserLoading, setUserLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setUserLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      setUserLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  return (
    <UserContext.Provider value={{ user, isUserLoading, firestore, auth }}>
      {children}
    </UserContext.Provider>
  );
}
