'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Menu,
  ArrowLeft,
  MessageSquare,
  Drama,
  CreditCard,
  Loader2,
} from 'lucide-react';
import { useUser } from '@/firebase';
import { getActivities, type Activity } from '@/lib/activity';
import { formatDistanceToNow } from 'date-fns';

type ActivityFilter = 'all' | 'chats' | 'roleplays' | 'purchases';

export default function ActivityPage() {
  const [filter, setFilter] = useState<ActivityFilter>('all');
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, loading: userLoading, firestore } = useUser();

  useEffect(() => {
    // If the user is still being authenticated, do nothing yet.
    if (userLoading) {
      return;
    }

    // If authentication is done and there's a user, fetch activities.
    if (user && firestore) {
      setLoading(true);
      getActivities(firestore, user.uid)
        .then(userActivities => {
          setActivities(userActivities);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching activities:', error);
          setLoading(false);
        });
    } else {
      // If authentication is done and there's no user, stop loading.
      setLoading(false);
    }
  }, [user, userLoading, firestore]);

  const filteredActivities = activities.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'chats') return activity.type === 'chat';
    if (filter === 'roleplays') return activity.type === 'roleplay';
    if (filter === 'purchases') return activity.type === 'purchase';
    return true;
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'chat':
        return <MessageSquare className="w-6 h-6 text-gray-600" />;
      case 'roleplay':
        return <Drama className="w-6 h-6 text-gray-600" />;
      case 'purchase':
        return <CreditCard className="w-6 h-6 text-gray-600" />;
      default:
        return <MessageSquare className="w-6 h-6 text-gray-600" />;
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return { timeAgo: '', date: '' };
    const date = timestamp.toDate();
    return {
      timeAgo: formatDistanceToNow(date, { addSuffix: true }),
      date: date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Page Header */}
      <div className="border-b border-gray-200 bg-white py-8">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/profile"
              className="flex items-center gap-2 text-black hover:text-gray-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back to Profile</span>
            </Link>
          </div>
          <div className="mt-4">
            <h1 className="text-3xl font-bold text-black mb-2">
              Activity History
            </h1>
            <p className="text-base text-black/70">
              View all your past activities and interactions
            </p>
          </div>
        </div>
      </div>

      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Filter Buttons */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`rounded-full px-6 py-2 font-medium transition-colors ${
              filter === 'all'
                ? 'bg-black text-white'
                : 'border-2 border-gray-200 bg-white text-black hover:border-black'
            }`}
          >
            All Activity
          </button>
          <button
            onClick={() => setFilter('chats')}
            className={`flex items-center gap-2 rounded-full px-6 py-2 font-medium transition-colors ${
              filter === 'chats'
                ? 'bg-black text-white'
                : 'border-2 border-gray-200 bg-white text-black hover:border-black'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            Chats
          </button>
          <button
            onClick={() => setFilter('roleplays')}
            className={`flex items-center gap-2 rounded-full px-6 py-2 font-medium transition-colors ${
              filter === 'roleplays'
                ? 'bg-black text-white'
                : 'border-2 border-gray-200 bg-white text-black hover:border-black'
            }`}
          >
            <Drama className="h-4 w-4" />
            Role-Plays
          </button>
          <button
            onClick={() => setFilter('purchases')}
            className={`flex items-center gap-2 rounded-full px-6 py-2 font-medium transition-colors ${
              filter === 'purchases'
                ? 'bg-black text-white'
                : 'border-2 border-gray-200 bg-white text-black hover:border-black'
            }`}
          >
            <CreditCard className="h-4 w-4" />
            Purchases
          </button>
        </div>

        {/* Activity List */}
        <div className="soft-card rounded-2xl bg-white p-8 shadow-lg">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
            </div>
          ) : (
            <div className="space-y-4">
              {filteredActivities.length > 0 ? (
                filteredActivities.map(activity => {
                  const { timeAgo, date } = formatDate(activity.createdAt);
                  return (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 rounded-xl border border-gray-200 p-6 transition-colors hover:bg-gray-50"
                    >
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gray-100">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-base font-medium text-black">
                          {activity.title}
                        </p>
                        <p className="mt-1 text-sm text-gray-600">
                          {activity.description}
                        </p>
                        <div className="mt-2 flex items-center gap-4">
                          <p className="text-xs text-gray-500">{timeAgo}</p>
                          <span className="text-xs text-gray-400">•</span>
                          <p className="text-xs text-gray-500">{date}</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-12 text-center">
                  <p className="text-gray-500">
                    No activities found. Start a chat or a simulation to see
                    your history here.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
