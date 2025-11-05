
'use client';

import AppSidebar from "@/components/AppSidebar";
import { useUser } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading, firestore } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [isCheckingOnboarding, setIsCheckingOnboarding] = useState(true);

  useEffect(() => {
    if (isUserLoading || !firestore) {
      return;
    }

    if (!user) {
      // If user is not logged in, redirect to home/login
      router.push('/');
      return;
    }

    // Don't run check if user is already on the onboarding page
    if (pathname.startsWith('/onboarding')) {
        setIsCheckingOnboarding(false);
        return;
    }

    const checkOnboardingStatus = async () => {
      const userDocRef = doc(firestore, 'users', user.uid);
      const docSnap = await getDoc(userDocRef);

      if (docSnap.exists() && docSnap.data().primaryInterest) {
        // User has completed onboarding
        setIsCheckingOnboarding(false);
      } else {
        // User is new or hasn't completed onboarding, redirect them
        router.push('/onboarding');
      }
    };

    checkOnboardingStatus();

  }, [user, isUserLoading, firestore, router, pathname]);

  if (isUserLoading || isCheckingOnboarding) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-secondary">
      <AppSidebar />
      <main className="flex-1 flex-col md:ml-64">{children}</main>
    </div>
  );
}
