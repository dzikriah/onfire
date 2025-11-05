
"use client"

import type React from "react"
import { useState, useEffect, useTransition } from "react"
import {
  Menu,
  Drama,
  MessageSquare,
  User,
  Edit,
  CheckCircle,
  Upload,
  X,
  Zap,
  CreditCard,
  Download,
  FileText,
  Shield,
  Loader2,
  Activity,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useUser } from "@/firebase"
import { getActivities, type Activity as ActivityType } from "@/lib/activity"
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore"
import { format, formatDistanceToNow } from "date-fns"
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword, updateProfile } from "firebase/auth"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import UserPlanBadge from "@/components/UserPlanBadge"

type SettingsTab =
  | "profile"
  | "activity"
  | "account"
  | "notifications"
  | "privacy"
  | "billing"
  | "help"

export default function ProfilePage() {
  const { user, firestore, auth, isUserLoading } = useUser()
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showProfilePictureModal, setShowProfilePictureModal] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [recentActivities, setRecentActivities] = useState<ActivityType[]>([])
  const [activitiesLoading, setActivitiesLoading] = useState(true)
  const [isPasswordPending, startPasswordTransition] = useTransition();
  const [isProfilePending, startProfileTransition] = useTransition();
  const [passwordStatus, setPasswordStatus] = useState<{ isError: boolean; message: string; } | null>(null);
  const [memberSince, setMemberSince] = useState('');


  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    targetCountry: "japan",
    educationLevel: "bachelor",
    yearsOfExperience: "3-5",
    industry: "technology",
    primaryInterest: "both",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    planType: 'Professional',
    totalCredits: 400,
    usedCredits: 0,
  })
  const [notifications, setNotifications] = useState({
    email: true,
    marketing: false,
    weeklyReports: true,
    newFeatures: true,
  })

  const searchParams = useSearchParams()

  useEffect(() => {
    if (user && firestore) {
        const userDocRef = doc(firestore, "users", user.uid);
        getDoc(userDocRef).then(docSnap => {
            if (docSnap.exists()) {
                const data = docSnap.data();
                setFormData(prev => ({
                    ...prev,
                    fullName: data.fullName || user.displayName || '',
                    email: data.email || user.email || '',
                    targetCountry: data.targetCountry || 'japan',
                    educationLevel: data.educationLevel || 'bachelor',
                    yearsOfExperience: data.yearsOfExperience || '3-5',
                    industry: data.industry || 'technology',
                    primaryInterest: data.primaryInterest || 'both',
                    planType: data.planType || 'Professional',
                    totalCredits: data.totalCredits || 400,
                    usedCredits: data.usedCredits || 0,
                }));
            } else {
                 setFormData(prev => ({
                    ...prev,
                    fullName: user.displayName || '',
                    email: user.email || '',
                }));
            }
        });
        if (user.metadata.creationTime) {
            setMemberSince(format(new Date(user.metadata.creationTime), 'MMMM yyyy'));
        }
    }
  }, [user, firestore]);

  useEffect(() => {
    const tab = searchParams.get("tab")
    if (
      tab &&
      [
        "profile",
        "activity",
        "account",
        "notifications",
        "privacy",
        "billing",
        "help",
      ].includes(tab)
    ) {
      setActiveTab(tab as SettingsTab)
    }
  }, [searchParams])

  useEffect(() => {
    if (user && firestore) {
      setActivitiesLoading(true)
      getActivities(firestore, user.uid)
        .then(userActivities => {
          setRecentActivities(userActivities.slice(0, 4)) // Get latest 4 activities
          setActivitiesLoading(false)
        })
        .catch(error => {
          console.error("Error fetching recent activities:", error)
          setActivitiesLoading(false)
        })
    } else if (!isUserLoading) {
      setActivitiesLoading(false)
    }
  }, [user, firestore, isUserLoading])
  
  const creditsRemaining = formData.totalCredits - formData.usedCredits;
  const userUsage = {
    totalCredits: formData.totalCredits,
    usedCredits: formData.usedCredits,
    remainingCredits: creditsRemaining > 0 ? creditsRemaining : 0,
  };


  const getActivityIcon = (type: string) => {
    switch (type) {
      case "chat":
        return <MessageSquare className="w-5 h-5 text-gray-900" />
      case "roleplay":
        return <Drama className="w-5 h-5 text-gray-900" />
      case "purchase":
        return <CreditCard className="w-5 h-5 text-gray-900" />
      default:
        return <Activity className="w-5 h-5 text-gray-900" />
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }
    
  const handleSave = () => {
    if (!user || !firestore || !auth) return;

    startProfileTransition(async () => {
        try {
            // Update Firebase Auth profile
            if (user.displayName !== formData.fullName) {
                await updateProfile(user, { displayName: formData.fullName });
            }

            // Update Firestore document
            const userDocRef = doc(firestore, 'users', user.uid);
            await setDoc(userDocRef, {
                fullName: formData.fullName,
                email: formData.email,
                targetCountry: formData.targetCountry,
                educationLevel: formData.educationLevel,
                yearsOfExperience: formData.yearsOfExperience,
                industry: formData.industry,
                primaryInterest: formData.primaryInterest,
                updatedAt: serverTimestamp(),
            }, { merge: true });

            toast({
                title: 'Success!',
                description: 'Your profile has been updated.',
            });

        } catch (error) {
            console.error("Error updating profile:", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to update profile. Please try again.',
            });
        }
    });
  };

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleProfilePictureUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]
    if (file) {
      console.log("Uploading profile picture:", file)
      setShowProfilePictureModal(false)
    }
  }
  
  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !auth || !user.email) {
      setPasswordStatus({ isError: true, message: 'User not authenticated.' });
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setPasswordStatus({ isError: true, message: 'New passwords do not match.' });
      return;
    }
    if (formData.newPassword.length < 6) {
        setPasswordStatus({ isError: true, message: 'Password must be at least 6 characters long.' });
        return;
    }

    startPasswordTransition(async () => {
        setPasswordStatus(null);
        try {
            const credential = EmailAuthProvider.credential(user.email!, formData.currentPassword);
            await reauthenticateWithCredential(user, credential);
            await updatePassword(user, formData.newPassword);
            setPasswordStatus({ isError: false, message: 'Password updated successfully!' });
            setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
        } catch (error: any) {
            let message = 'An error occurred. Please try again.';
            if (error.code === 'auth/wrong-password') {
                message = 'Incorrect current password.';
            } else if (error.code === 'auth/weak-password') {
                message = 'The new password is too weak.';
            }
            setPasswordStatus({ isError: true, message });
        }
    });
  };

  const handleDeleteAccount = () => {
    console.log("Deleting account...")
    setShowDeleteConfirm(false)
  }

  const handleDownloadData = async () => {
    if (!user || !firestore) return
    setIsDownloading(true)
    try {
      // Fetch user profile
      const userDocRef = doc(firestore, "users", user.uid)
      const userDocSnap = await getDoc(userDocRef)
      const userProfile = userDocSnap.exists() ? userDocSnap.data() : {}

      // Fetch user activities
      const userActivities = await getActivities(firestore, user.uid)

      const dataToDownload = {
        profile: userProfile,
        activities: userActivities.map(act => ({
          ...act,
          // Convert Firestore Timestamp to a serializable string
          createdAt: act.createdAt.toDate().toISOString(),
        })),
      }

      const jsonString = JSON.stringify(dataToDownload, null, 2)
      const blob = new Blob([jsonString], { type: "application/json" })
      const url = URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = `workabroadly_data_${user.uid}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Failed to download user data:", error)
      // Optionally, show a toast notification for the error
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">
                Profile & Settings
              </h1>
              <p className="text-base text-black/70">
                Manage your account and preferences
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="soft-card rounded-2xl bg-white shadow-md p-4 space-y-2">
              <Button
                onClick={() => setActiveTab("profile")}
                variant={activeTab === "profile" ? "default" : "ghost"}
                className={`w-full text-left justify-start rounded-xl p-3 transition-colors ${
                  activeTab === "profile"
                    ? "bg-black text-white"
                    : "hover:bg-black/5 text-black"
                }`}
              >
                Profile
              </Button>
              <Button
                onClick={() => setActiveTab("activity")}
                variant={activeTab === "activity" ? "default" : "ghost"}
                className={`w-full text-left justify-start rounded-xl p-3 transition-colors ${
                  activeTab === "activity"
                    ? "bg-black text-white"
                    : "hover:bg-black/5 text-black"
                }`}
              >
                Recent Activity
              </Button>
              <Button
                onClick={() => setActiveTab("account")}
                variant={activeTab === "account" ? "default" : "ghost"}
                className={`w-full text-left justify-start rounded-xl p-3 transition-colors ${
                  activeTab === "account"
                    ? "bg-black text-white"
                    : "hover:bg-black/5 text-black"
                }`}
              >
                Account Settings
              </Button>
              <Button
                onClick={() => setActiveTab("notifications")}
                variant={activeTab === "notifications" ? "default" : "ghost"}
                className={`w-full text-left justify-start rounded-xl p-3 transition-colors ${
                  activeTab === "notifications"
                    ? "bg-black text-white"
                    : "hover:bg-black/5 text-black"
                }`}
              >
                Notification Preferences
              </Button>
              <Button
                onClick={() => setActiveTab("privacy")}
                variant={activeTab === "privacy" ? "default" : "ghost"}
                className={`w-full text-left justify-start rounded-xl p-3 transition-colors ${
                  activeTab === "privacy"
                    ? "bg-black text-white"
                    : "hover:bg-black/5 text-black"
                }`}
              >
                Privacy & Data
              </Button>
              <Button
                onClick={() => setActiveTab("billing")}
                variant={activeTab === "billing" ? "default" : "ghost"}
                className={`w-full text-left justify-start rounded-xl p-3 transition-colors ${
                  activeTab === "billing"
                    ? "bg-black text-white"
                    : "hover:bg-black/5 text-black"
                }`}
              >
                Plan & Billing
              </Button>
              <Button
                onClick={() => setActiveTab("help")}
                variant={activeTab === "help" ? "default" : "ghost"}
                className={`w-full text-left justify-start rounded-xl p-3 transition-colors ${
                  activeTab === "help"
                    ? "bg-black text-white"
                    : "hover:bg-black/5 text-black"
                }`}
              >
                Help & Support
              </Button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            {activeTab === "profile" && (
              <div className="soft-card rounded-2xl bg-white shadow-lg p-8">
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-black border-4 border-gray-200 shadow-md flex items-center justify-center">
                      <User className="w-12 h-12 text-white" />
                    </div>
                    <Button
                      onClick={() => setShowProfilePictureModal(true)}
                      size="icon"
                      className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shadow-md hover:bg-gray-800"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-black">
                      {formData.fullName || "New User"}
                    </h2>
                    <p className="text-sm text-black/70">{formData.email}</p>
                    {memberSince && <p className="text-xs text-black/50 mt-1">
                        Member since {memberSince}
                    </p>}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-black mb-4">
                  Personal Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Full Name
                    </label>
                    <Input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Email
                    </label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="flex-1 rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none"
                        disabled
                      />
                      <span className="text-xs bg-green-100 text-green-800 rounded-full px-3 py-1 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Verified
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Primary Interest
                    </label>
                    <Select
                      name="primaryInterest"
                      value={formData.primaryInterest}
                      onValueChange={value =>
                        handleSelectChange("primaryInterest", value)
                      }
                    >
                      <SelectTrigger className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none">
                        <SelectValue placeholder="Select interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="expat-ai">
                          AI Expat Consultant
                        </SelectItem>
                        <SelectItem value="roleplay">
                          Cultural Role-Play Simulation
                        </SelectItem>
                        <SelectItem value="both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Target Country
                    </label>
                    <Select
                      name="targetCountry"
                      value={formData.targetCountry}
                      onValueChange={value =>
                        handleSelectChange("targetCountry", value)
                      }
                    >
                      <SelectTrigger className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none">
                        <SelectValue placeholder="Select country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="japan">Japan</SelectItem>
                        <SelectItem value="korea">Korea</SelectItem>
                        <SelectItem value="both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Education Level
                    </label>
                    <Select
                      name="educationLevel"
                      value={formData.educationLevel}
                      onValueChange={value =>
                        handleSelectChange("educationLevel", value)
                      }
                    >
                      <SelectTrigger className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none">
                        <SelectValue placeholder="Select education level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high-school">High School</SelectItem>
                        <SelectItem value="associate">
                          Associate Degree
                        </SelectItem>
                        <SelectItem value="bachelor">
                          Bachelor's Degree
                        </SelectItem>
                        <SelectItem value="master">Master's Degree</SelectItem>
                        <SelectItem value="doctorate">Doctorate</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Years of Experience
                    </label>
                    <Select
                      name="yearsOfExperience"
                      value={formData.yearsOfExperience}
                      onValueChange={value =>
                        handleSelectChange("yearsOfExperience", value)
                      }
                    >
                      <SelectTrigger className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none">
                        <SelectValue placeholder="Select years of experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">0-1 years</SelectItem>
                        <SelectItem value="1-3">1-3 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="5-10">5-10 years</SelectItem>
                        <SelectItem value="10+">10+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Industry
                    </label>
                    <Select
                      name="industry"
                      value={formData.industry}
                      onValueChange={value =>
                        handleSelectChange("industry", value)
                      }
                    >
                      <SelectTrigger className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none">
                        <SelectValue placeholder="Not specified" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="manufacturing">
                          Manufacturing
                        </SelectItem>
                        <SelectItem value="hospitality">Hospitality</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button onClick={handleSave} disabled={isProfilePending} className="mt-6 rounded-full bg-black text-white px-6 py-2 shadow-md hover:bg-gray-800 transition-colors">
                  {isProfilePending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </div>
            )}

            {activeTab === "activity" && (
              <div className="soft-card rounded-2xl bg-white shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    Recent Activity
                  </h3>
                  <Link
                    href="/activity"
                    className="text-sm text-gray-900 hover:text-gray-700 font-medium"
                  >
                    View All
                  </Link>
                </div>
                 {activitiesLoading ? (
                  <div className="flex justify-center items-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recentActivities.length > 0 ? (
                      recentActivities.map(activity => (
                        <div key={activity.id} className="bg-white rounded-xl shadow-md p-6 flex items-center gap-4 border border-gray-200">
                          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                            {getActivityIcon(activity.type)}
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800 font-medium">{activity.title}</p>
                            <p className="text-xs text-gray-500">
                               {formatDistanceToNow(activity.createdAt.toDate(), { addSuffix: true })} • {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                       <div className="text-center py-12">
                        <p className="text-gray-500">No recent activities found.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === "account" && (
              <>
                <div className="soft-card rounded-2xl bg-white shadow-lg p-8">
                   <form onSubmit={handlePasswordChange}>
                    <h3 className="text-lg font-bold text-black mb-4">
                        Change Password
                    </h3>
                    {passwordStatus && (
                        <Alert variant={passwordStatus.isError ? "destructive" : "default"} className={`mb-4 ${passwordStatus.isError ? '' : 'bg-green-50 border-green-200 text-green-800'}`}>
                            <AlertCircle className={`h-4 w-4 ${passwordStatus.isError ? 'text-destructive' : 'text-green-600'}`} />
                            <AlertTitle>{passwordStatus.isError ? 'Error' : 'Success'}</AlertTitle>
                            <AlertDescription>{passwordStatus.message}</AlertDescription>
                        </Alert>
                    )}
                    <div className="space-y-4">
                        <div>
                        <label className="block text-sm font-medium text-black mb-2">
                            Current Password
                        </label>
                        <Input
                            type="password"
                            name="currentPassword"
                            value={formData.currentPassword}
                            onChange={handleInputChange}
                            required
                            className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none"
                        />
                        </div>
                        <div>
                        <label className="block text-sm font-medium text-black mb-2">
                            New Password
                        </label>
                        <Input
                            type="password"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleInputChange}
                             required
                            className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none"
                        />
                        </div>
                        <div>
                        <label className="block text-sm font-medium text-black mb-2">
                            Confirm New Password
                        </label>
                        <Input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                             required
                            className="w-full rounded-xl border-2 border-black/20 bg-white p-3 focus:border-black focus:outline-none"
                        />
                        </div>
                    </div>
                    <Button type="submit" disabled={isPasswordPending} className="mt-6 rounded-full bg-black text-white px-6 py-2 shadow-md hover:bg-gray-800 transition-colors">
                         {isPasswordPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Update Password
                    </Button>
                   </form>
                </div>

                <div className="soft-card rounded-2xl bg-red-50 border-l-4 border-red-500 p-6">
                  <h3 className="text-lg font-bold text-red-900 mb-2">
                    Danger Zone
                  </h3>
                  <p className="text-sm text-red-700 mb-4">
                    Once you delete your account, there is no going back. Please
                    be certain.
                  </p>
                  <Button
                    onClick={() => setShowDeleteConfirm(true)}
                    variant="destructive"
                    className="rounded-full bg-red-600 text-white px-6 py-2 hover:bg-red-700 transition-colors font-medium"
                  >
                    Delete Account
                  </Button>
                </div>
              </>
            )}

            {activeTab === "notifications" && (
              <div className="soft-card rounded-2xl bg-white shadow-lg p-8">
                <h3 className="text-lg font-bold text-black mb-6">
                  Notification Preferences
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p className="font-medium text-black">
                        Email Notifications
                      </p>
                      <p className="text-sm text-black/70">
                        Receive email updates about your activity
                      </p>
                    </div>
                    <Button
                      onClick={() => handleNotificationToggle("email")}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        notifications.email ? "bg-black" : "bg-black/20"
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          notifications.email ? "translate-x-6" : ""
                        }`}
                      />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p className="font-medium text-black">Marketing Emails</p>
                      <p className="text-sm text-black/70">
                        Receive promotional content and offers
                      </p>
                    </div>
                    <Button
                      onClick={() => handleNotificationToggle("marketing")}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        notifications.marketing ? "bg-black" : "bg-black/20"
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          notifications.marketing ? "translate-x-6" : ""
                        }`}
                      />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p className="font-medium text-black">
                        Weekly Progress Reports
                      </p>
                      <p className="text-sm text-black/70">
                        Get weekly summaries of your learning progress
                      </p>
                    </div>
                    <Button
                      onClick={() => handleNotificationToggle("weeklyReports")}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        notifications.weeklyReports
                          ? "bg-black"
                          : "bg-black/20"
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          notifications.weeklyReports ? "translate-x-6" : ""
                        }`}
                      />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium text-black">
                        New Feature Announcements
                      </p>
                      <p className="text-sm text-black/70">
                        Be notified about new features and updates
                      </p>
                    </div>
                    <Button
                      onClick={() => handleNotificationToggle("newFeatures")}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        notifications.newFeatures ? "bg-black" : "bg-black/20"
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                          notifications.newFeatures ? "translate-x-6" : ""
                        }`}
                      />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "privacy" && (
              <div className="soft-card rounded-2xl bg-white shadow-lg p-8">
                <h3 className="text-lg font-bold text-black mb-6">
                  Privacy & Data
                </h3>
                <div className="space-y-4">
                  <Button
                    variant="outline"
                    className="w-full justify-between items-center text-left rounded-full border-2 border-black/20 p-4 hover:border-black transition-colors"
                    onClick={handleDownloadData}
                    disabled={isDownloading}
                  >
                    <div className="flex items-center gap-3">
                      <Download className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-black">
                          Download Your Data
                        </p>
                        <p className="text-sm text-black/70">
                          Get a copy of all your data
                        </p>
                      </div>
                    </div>
                    {isDownloading && (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    )}
                  </Button>
                  <Link href="/privacy-policy" passHref>
                    <Button
                      variant="outline"
                      className="w-full justify-between items-center text-left rounded-full border-2 border-black/20 p-4 hover:border-black transition-colors"
                      asChild
                    >
                      <a>
                        <div className="flex items-center gap-3">
                          <Shield className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium text-black">
                              Privacy Policy
                            </p>
                            <p className="text-sm text-black/70">
                              Read our privacy policy
                            </p>
                          </div>
                        </div>
                      </a>
                    </Button>
                  </Link>
                  <Link href="/terms-of-service" passHref>
                    <Button
                      variant="outline"
                      className="w-full justify-between items-center text-left rounded-full border-2 border-black/20 p-4 hover:border-black transition-colors"
                      asChild
                    >
                      <a>
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium text-black">
                              Terms of Service
                            </p>
                            <p className="text-sm text-black/70">
                              Read our terms of service
                            </p>
                          </div>
                        </div>
                      </a>
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "billing" && (
              <div className="space-y-6">
                <div className="soft-card rounded-2xl bg-white shadow-lg p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-black">
                      Current Plan
                    </h3>
                    <div className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full">
                      <Zap className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-black to-gray-800 text-white rounded-2xl p-8 mb-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h4 className="text-3xl font-bold mb-2">
                          {userUsage.remainingCredits}
                        </h4>
                        <p className="text-white/70">Credits Remaining</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">
                          {userUsage.usedCredits}
                        </div>
                        <p className="text-white/70 text-sm">Credits Used</p>
                      </div>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className="bg-white rounded-full h-2 transition-all"
                        style={{
                          width: `${
                            (userUsage.usedCredits / userUsage.totalCredits) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6 mb-8">
                    <h4 className="font-bold text-black mb-4">Plan Details</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Plan Type</span>
                        <span className="font-medium text-black">
                          {formData.planType}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Monthly Price</span>
                        <span className="font-medium text-black">$15.00</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Credits</span>
                        <span className="font-medium text-black">
                          {formData.totalCredits} credits
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6 mb-8">
                    <h4 className="font-medium text-black mb-4">
                      Payment Method
                    </h4>
                    <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl">
                      <div className="w-12 h-8 bg-gray-900 rounded flex items-center justify-center text-white text-xs font-bold">
                        VISA
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-black">
                          •••• •••• •••• 4242
                        </p>
                        <p className="text-xs text-gray-600">Expires 12/2025</p>
                      </div>
                      <Button
                        variant="link"
                        className="text-sm text-black hover:underline"
                      >
                        Edit
                      </Button>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-blue-600 mt-1" />
                      <div className="flex-1">
                        <h4 className="font-bold text-blue-900 mb-1">
                          Need More Credits?
                        </h4>
                        <p className="text-sm text-blue-700 mb-3">
                          Purchase additional credit packages or upgrade your
                          plan for more features.
                        </p>
                        <Link href="/my-plan">
                          <Button className="rounded-full bg-blue-600 text-white px-6 py-2 hover:bg-blue-700 transition-colors font-medium">
                            Manage Plan & Buy Credits
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="font-medium text-black mb-4">
                      Billing History
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-black">
                            Professional Plan
                          </p>
                          <p className="text-xs text-gray-600">Nov 1, 2025</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-black">
                            $15.00
                          </p>
                          <Button
                            variant="link"
                            className="text-xs text-black hover:underline"
                          >
                            Download
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-black">
                            Professional Plan
                          </p>
                          <p className="text-xs text-gray-600">Oct 1, 2025</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-black">
                            $15.00
                          </p>
                          <Button
                            variant="link"
                            className="text-xs text-black hover:underline"
                          >
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "help" && (
              <div className="soft-card rounded-2xl bg-white shadow-lg p-8">
                <h3 className="text-lg font-bold text-black mb-6">
                  Help & Support
                </h3>
                <div className="space-y-4">
                  <Link
                    href="mailto:workabroadlyapp@gmail.com?subject=I%20Like%20to%20Know%20More%20About%20WorkAbroadly&body=Hi%20WorkAbroadly%20Team%2C%0A%0AI%E2%80%99m%20interested%20in%20your%20platform%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20me%20grow%20my%20career%20internationally.%0A%0ALooking%20forward%20to%20your%20reply!%0A"
                    className="block w-full text-left rounded-full border-2 border-black/20 p-4 hover:border-black transition-colors"
                  >
                    <p className="font-medium text-black">Contact Support</p>
                    <p className="text-sm text-black/70">
                      Get help with any issues you're facing
                    </p>
                  </Link>
                  <Link
                    href="/#faq"
                    className="block w-full text-left rounded-full border-2 border-black/20 p-4 hover:border-black transition-colors"
                  >
                    <p className="font-medium text-black">FAQs</p>
                    <p className="text-sm text-black/70">
                      Find answers to common questions
                    </p>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left rounded-full border-2 border-black/20 p-4 hover:border-black transition-colors"
                  >
                    <div>
                      <p className="font-medium text-black">Feedback</p>
                      <p className="text-sm text-black/70">
                        Send us your thoughts and suggestions
                      </p>
                    </div>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Dialog
        open={showProfilePictureModal}
        onOpenChange={setShowProfilePictureModal}
      >
        <DialogContent className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
          <DialogHeader>
            <div className="flex items-center justify-between mb-6">
              <DialogTitle className="text-2xl font-bold text-gray-900">
                Change Profile Picture
              </DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowProfilePictureModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-gray-400 transition-colors">
              <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-sm text-gray-600 mb-4">
                Click to upload or drag and drop
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleProfilePictureUpload}
                className="hidden"
                id="profile-picture-upload"
              />
              <label
                htmlFor="profile-picture-upload"
                className="inline-block bg-black text-white px-6 py-2 rounded-full cursor-pointer hover:bg-gray-800 transition-colors"
              >
                Choose File
              </label>
            </div>
            <p className="text-xs text-gray-500 text-center">
              Supported formats: JPG, PNG, GIF (max 5MB)
            </p>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900 mb-4">
              Delete Account?
            </DialogTitle>
          </DialogHeader>
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete your account? This action cannot be
            undone. All your data, progress, and credits will be permanently
            deleted.
          </p>
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => setShowDeleteConfirm(false)}
              className="flex-1 rounded-full bg-gray-100 text-gray-900 px-6 py-3 hover:bg-gray-200 transition-colors font-medium"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteAccount}
              className="flex-1 rounded-full bg-red-600 text-white px-6 py-3 hover:bg-red-700 transition-colors font-medium"
            >
              Delete Account
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
