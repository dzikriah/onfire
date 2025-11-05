'use client';

import { Auth, onAuthStateChanged, User, signInAnonymously } from 'firebase/auth';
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
};

export const UserContext = createContext<UserState>({
  user: null,
  loading: true,
});

export const useUser = () => {
  const auth = useAuth();
  // firestore is no longer part of the context, but can be retrieved from useFirestore
  const firestore = useFirestore();
  const context = useContext(UserContext);

  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider.');
  }

  // The hook now returns the user state, plus the auth and firestore instances
  return { ...context, auth, firestore };
};

export function UserProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        setLoading(false);
      } else {
        // If no user is logged in, sign them in anonymously.
        try {
          const userCredential = await signInAnonymously(auth);
          setUser(userCredential.user);
        } catch (error) {
          console.error("Anonymous sign-in failed:", error);
        } finally {
          setLoading(false);
        }
      }
    });

    return () => unsubscribe();
  }, [auth]);

  return (
    <UserContext.Provider value={{ user, loading }}>
      {children}
    </UserContext.Provider>
  );
}
