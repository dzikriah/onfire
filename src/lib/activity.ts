import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  getDocs,
  orderBy,
  Timestamp,
  Firestore,
} from 'firebase/firestore';
import type { Firestore as AdminFirestore } from 'firebase-admin/firestore';


// Define the Activity type based on the backend.json schema
export interface Activity {
  id: string;
  userId: string;
  type: 'chat' | 'roleplay' | 'purchase';
  title: string;
  description: string;
  createdAt: Timestamp;
}

export type ActivityInput = Omit<Activity, 'id' | 'createdAt'>;

/**
 * Logs a user activity to Firestore.
 * This can be called from both client and server environments.
 * @param db The Firestore instance (can be client or admin).
 * @param activity The activity data to log.
 */
export const logActivity = async (db: Firestore | AdminFirestore, activity: ActivityInput) => {
  if (!activity.userId) {
    console.error('Activity log attempt failed: Missing userId.');
    return;
  }
  // This function can now accept both client and admin Firestore instances.
  // The collection path is compatible with both.
  const activitiesRef = collection(db as any, 'users', activity.userId, 'activities');
  try {
    await addDoc(activitiesRef, {
      ...activity,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
     console.error('Error logging activity:', error);
    // In a real app, you might want to emit this to a proper error handler
  }
};

/**
 * Fetches all activities for a specific user.
 * @param db The Firestore instance.
 * @param userId The ID of the user whose activities to fetch.
 * @returns A promise that resolves to an array of activities.
 */
export const getActivities = async (
  db: Firestore,
  userId: string
): Promise<Activity[]> => {
  if (!userId) {
    console.error('Could not fetch activities: Missing userId.');
    return [];
  }
  const activitiesRef = collection(db, 'users', userId, 'activities');
  const q = query(activitiesRef, orderBy('createdAt', 'desc'));

  try {
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(
      doc =>
        ({
          id: doc.id,
          ...doc.data(),
        } as Activity)
    );
  } catch (error) {
    console.error('Error fetching activities:', error);
    // In a real app, you might want to show a toast to the user
    return [];
  }
};
