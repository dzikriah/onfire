import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { firebaseConfig } from './config';
import 'firebase/auth';
import 'firebase/firestore';

import { useUser } from './auth/use-user';
import { useAuth, useFirestore, useFirebaseApp } from './provider';

function initializeFirebase(): FirebaseApp {
  if (getApps().length) {
    return getApp();
  }

  return initializeApp(firebaseConfig);
}

export {
  initializeFirebase,
  useUser,
  useAuth,
  useFirestore,
  useFirebaseApp,
};
