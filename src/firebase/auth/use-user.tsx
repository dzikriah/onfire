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
  loading: boolean;
  firestore: Firestore | null;
};

export const UserContext = createContext<UserState>({
  user: null,
  loading: true,
  firestore: null,
});

export const useUser = () => {
  return useContext(UserContext);
};

export function UserProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  return (
    <UserContext.Provider value={{ user, loading, firestore }}>
      {children}
    </UserContext.Provider>
  );
}
