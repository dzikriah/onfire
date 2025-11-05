
"use client"

import type React from "react"
import { useState, useEffect } from "react"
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
} from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { getMockUserUsage, getCreditUsage, getRemainingUsage } from "@/lib/usage-calculator"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type SettingsTab = "profile" | "activity" | "account" | "notifications" | "privacy" | "billing" | "help"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showProfilePictureModal, setShowProfilePictureModal] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    targetCountry: "japan",
    educationLevel: "bachelor",
    yearsOfExperience: "3-5",
    industry: "technology",
    primaryInterest: "both",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [notifications, setNotifications] = useState({
    email: true,
    marketing: false,
    weeklyReports: true,
    newFeatures: true,
  })

  const userUsage = getMockUserUsage()
  const creditUsage = getCreditUsage(userUsage)
  const remainingUsage = getRemainingUsage(userUsage)

  const searchParams = useSearchParams()

  useEffect(() => {
    const tab = searchParams.get("tab")
    if (tab && ["profile", "activity", "account", "notifications", "privacy", "billing", "help"].includes(tab)) {
      setActiveTab(tab as SettingsTab)
    }
  }, [searchParams])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNotificationToggle = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      console.log("Uploading profile picture:", file)
      setShowProfilePictureModal(false)
    }
  }

  const handleDeleteAccount = () => {
    console.log("Deleting account...")
    setShowDeleteConfirm(false)
  }

  const TabButton = ({ tabName, label }: { tabName: SettingsTab; label: string }) => (
    <Button
      variant={activeTab === tabName ? "default" : "ghost"}
      onClick={() => setActiveTab(tabName)}
      className="w-full justify-start"
    >
      {label}
    </Button>
  )

  return (
    <div className="flex flex-1 flex-col">
      <PageHeader title="Profile & Settings" />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-2 space-y-1">
                  <TabButton tabName="profile" label="Profile" />
                  <TabButton tabName="activity" label="Recent Activity" />
                  <TabButton tabName="account" label="Account Settings" />
                  <TabButton tabName="notifications" label="Notifications" />
                  <TabButton tabName="privacy" label="Privacy & Data" />
                  <TabButton tabName="billing" label="Plan & Billing" />
                  <TabButton tabName="help" label="Help & Support" />
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3 space-y-6">
              {activeTab === "profile" && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <Avatar className="w-24 h-24 border-4">
                            <AvatarFallback>
                                <User className="w-12 h-12" />
                            </AvatarFallback>
                        </Avatar>
                        <Button
                          onClick={() => setShowProfilePictureModal(true)}
                          size="icon"
                          className="absolute bottom-0 right-0 w-8 h-8 rounded-full"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">{formData.fullName}</h2>
                        <p className="text-sm text-muted-foreground">{formData.email}</p>
                        <p className="text-xs text-muted-foreground mt-1">Member since October 2025</p>
                      </div>
                    </div>
                  </CardHeader>
                  <Separator />
                  <CardContent className="pt-6">
                    <h3 className="text-lg font-bold mb-4">Personal Information</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name</label>
                        <Input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <div className="flex items-center gap-2">
                           <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="flex-1"
                          />
                           <span className="text-xs bg-green-100 text-green-800 rounded-full px-3 py-1 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Verified
                          </span>
                        </div>
                      </div>
                       <div>
                        <label className="block text-sm font-medium mb-2">Primary Interest</label>
                         <Select name="primaryInterest" value={formData.primaryInterest} onValueChange={(value) => handleSelectChange('primaryInterest', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select interest" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="expat-ai">AI Expat Consultant</SelectItem>
                              <SelectItem value="roleplay">Cultural Role-Play Simulation</SelectItem>
                              <SelectItem value="both">Both</SelectItem>
                            </SelectContent>
                        </Select>
                      </div>
                       <div>
                        <label className="block text-sm font-medium mb-2">Target Country</label>
                        <Select name="targetCountry" value={formData.targetCountry} onValueChange={(value) => handleSelectChange('targetCountry', value)}>
                            <SelectTrigger>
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
                        <label className="block text-sm font-medium mb-2">Education Level</label>
                        <Select name="educationLevel" value={formData.educationLevel} onValueChange={(value) => handleSelectChange('educationLevel', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select education level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="high-school">High School</SelectItem>
                              <SelectItem value="associate">Associate Degree</SelectItem>
                              <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                              <SelectItem value="master">Master's Degree</SelectItem>
                              <SelectItem value="doctorate">Doctorate</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                      </div>
                       <div>
                        <label className="block text-sm font-medium mb-2">Years of Experience</label>
                         <Select name="yearsOfExperience" value={formData.yearsOfExperience} onValueChange={(value) => handleSelectChange('yearsOfExperience', value)}>
                            <SelectTrigger>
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
                        <label className="block text-sm font-medium mb-2">Industry</label>
                        <Select name="industry" value={formData.industry} onValueChange={(value) => handleSelectChange('industry', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Not specified" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="technology">Technology</SelectItem>
                              <SelectItem value="healthcare">Healthcare</SelectItem>
                              <SelectItem value="education">Education</SelectItem>
                              <SelectItem value="finance">Finance</SelectItem>
                              <SelectItem value="manufacturing">Manufacturing</SelectItem>
                              <SelectItem value="hospitality">Hospitality</SelectItem>
                              <SelectItem value="retail">Retail</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button className="mt-6">
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              )}

              {activeTab === "activity" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>
                            <Link href="/activity" className="text-sm text-primary hover:underline">
                                View All
                            </Link>
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="bg-secondary rounded-lg p-4 flex items-center gap-4">
                            <Avatar className="h-10 w-10">
                                <AvatarFallback><Drama className="w-5 h-5" /></AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="font-medium">Completed Japanese Business Meeting scenario</p>
                                <p className="text-xs text-muted-foreground">2 hours ago • Role-Play Practice</p>
                            </div>
                        </div>
                        <div className="bg-secondary rounded-lg p-4 flex items-center gap-4">
                             <Avatar className="h-10 w-10">
                                <AvatarFallback><MessageSquare className="w-5 h-5" /></AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="font-medium">Asked about visa renewal process</p>
                                <p className="text-xs text-muted-foreground">5 hours ago • Expat AI Chat</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
              )}

              {activeTab === "account" && (
                <>
                  <Card>
                    <CardHeader>
                        <CardTitle>Change Password</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Current Password</label>
                            <Input type="password" name="currentPassword" value={formData.currentPassword} onChange={handleInputChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">New Password</label>
                            <Input type="password" name="newPassword" value={formData.newPassword} onChange={handleInputChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                            <Input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} />
                        </div>
                    </CardContent>
                     <CardContent>
                        <Button>Update Password</Button>
                    </CardContent>
                  </Card>
                   <Alert variant="destructive" className="border-l-4 border-destructive">
                      <AlertTitle className="font-bold">Danger Zone</AlertTitle>
                      <AlertDescription>
                        <p className="mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                        <Button
                            onClick={() => setShowDeleteConfirm(true)}
                            variant="destructive"
                        >
                            Delete Account
                        </Button>
                      </AlertDescription>
                  </Alert>
                </>
              )}

              {activeTab === "notifications" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Notification Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between py-3 border-b">
                            <div>
                                <p className="font-medium">Email Notifications</p>
                                <p className="text-sm text-muted-foreground">Receive email updates about your activity</p>
                            </div>
                            <Switch checked={notifications.email} onCheckedChange={() => handleNotificationToggle("email")} />
                        </div>
                        <div className="flex items-center justify-between py-3 border-b">
                            <div>
                                <p className="font-medium">Marketing Emails</p>
                                <p className="text-sm text-muted-foreground">Receive promotional content and offers</p>
                            </div>
                            <Switch checked={notifications.marketing} onCheckedChange={() => handleNotificationToggle("marketing")} />
                        </div>
                        <div className="flex items-center justify-between py-3 border-b">
                            <div>
                                <p className="font-medium">Weekly Progress Reports</p>
                                <p className="text-sm text-muted-foreground">Get weekly summaries of your learning progress</p>
                            </div>
                            <Switch checked={notifications.weeklyReports} onCheckedChange={() => handleNotificationToggle("weeklyReports")} />
                        </div>
                        <div className="flex items-center justify-between py-3">
                            <div>
                                <p className="font-medium">New Feature Announcements</p>
                                <p className="text-sm text-muted-foreground">Be notified about new features and updates</p>
                            </div>
                            <Switch checked={notifications.newFeatures} onCheckedChange={() => handleNotificationToggle("newFeatures")} />
                        </div>
                    </CardContent>
                </Card>
              )}

              {activeTab === "privacy" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Privacy & Data</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                            <div>
                                <p className="font-medium">Download Your Data</p>
                                <p className="text-sm text-muted-foreground">Get a copy of all your data</p>
                            </div>
                        </Button>
                         <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                            <div>
                                <p className="font-medium">Privacy Policy</p>
                                <p className="text-sm text-muted-foreground">Read our privacy policy</p>
                            </div>
                        </Button>
                         <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                            <div>
                                <p className="font-medium">Terms of Service</p>
                                <p className="text-sm text-muted-foreground">Read our terms of service</p>
                            </div>
                        </Button>
                    </CardContent>
                </Card>
              )}

              {activeTab === "billing" && (
                <div className="space-y-6">
                    <Card>
                         <CardHeader>
                            <CardTitle className="text-2xl">Current Plan</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-primary text-primary-foreground rounded-lg p-6 mb-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h4 className="text-3xl font-bold mb-2">{creditUsage.creditsRemaining}</h4>
                                        <p className="opacity-70">Credits Remaining</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold">{creditUsage.creditsUsed}</div>
                                        <p className="opacity-70 text-sm">Credits Used</p>
                                    </div>
                                </div>
                                <div className="w-full bg-primary-foreground/20 rounded-full h-2">
                                    <div
                                    className="bg-primary-foreground rounded-full h-2"
                                    style={{ width: `${creditUsage.creditsUsed / 400 * 100}%` }}
                                    />
                                </div>
                            </div>
                             <div className="border-t pt-6 mb-6">
                                <h4 className="font-bold mb-4">Plan Details</h4>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between items-center"><span className="text-muted-foreground">Plan Type</span><span className="font-medium">Professional</span></div>
                                    <div className="flex justify-between items-center"><span className="text-muted-foreground">Monthly Price</span><span className="font-medium">$15.00</span></div>
                                    <div className="flex justify-between items-center"><span className="text-muted-foreground">Total Credits</span><span className="font-medium">400 credits</span></div>
                                </div>
                            </div>
                            <div className="border-t pt-6 mb-6">
                                <h4 className="font-medium mb-4">Payment Method</h4>
                                <div className="flex items-center gap-4 p-4 border rounded-lg">
                                    <CreditCard className="w-8 h-8" />
                                    <div className="flex-1">
                                    <p className="text-sm font-medium">•••• •••• •••• 4242</p>
                                    <p className="text-xs text-muted-foreground">Expires 12/2025</p>
                                    </div>
                                    <Button variant="ghost" size="sm">Edit</Button>
                                </div>
                            </div>
                              <Alert className="bg-blue-50 border-blue-200">
                                <CreditCard className="h-4 w-4 !text-blue-600" />
                                <AlertTitle className="font-bold text-blue-900">Need More Credits?</AlertTitle>
                                <AlertDescription className="text-blue-800">
                                    <p className="mb-3">Purchase additional credit packages or upgrade your plan for more features.</p>
                                    <Button asChild className="bg-blue-600 text-white hover:bg-blue-700">
                                        <Link href="#">Manage Plan & Buy Credits</Link>
                                    </Button>
                                </AlertDescription>
                            </Alert>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Billing History</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                             <div className="flex items-center justify-between p-3 border rounded-lg">
                              <div>
                                <p className="text-sm font-medium">Professional Plan</p>
                                <p className="text-xs text-muted-foreground">Nov 1, 2025</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium">$15.00</p>
                                <Button variant="link" className="text-xs p-0 h-auto">Download</Button>
                              </div>
                            </div>
                             <div className="flex items-center justify-between p-3 border rounded-lg">
                              <div>
                                <p className="text-sm font-medium">Professional Plan</p>
                                <p className="text-xs text-muted-foreground">Oct 1, 2025</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium">$15.00</p>
                                <Button variant="link" className="text-xs p-0 h-auto">Download</Button>
                              </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
              )}

              {activeTab === "help" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Help & Support</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button asChild variant="outline" className="w-full justify-start text-left h-auto py-3">
                             <Link href="mailto:workabroadlyapp@gmail.com?subject=I%20Like%20to%20Know%20More%20About%20WorkAbroadly&body=Hi%20WorkAbroadly%20Team%2C%0A%0AI%E2%80%99m%20interested%20in%20your%20platform%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20me%20grow%20my%20career%20internationally.%0A%0ALooking%20forward%20to%20your%20reply!%0A">
                                <div>
                                    <p className="font-medium">Contact Support</p>
                                    <p className="text-sm text-muted-foreground">Get help with any issues you're facing</p>
                                </div>
                            </Link>
                        </Button>
                         <Button asChild variant="outline" className="w-full justify-start text-left h-auto py-3">
                             <Link href="/#faq">
                                <div>
                                    <p className="font-medium">FAQs</p>
                                    <p className="text-sm text-muted-foreground">Find answers to common questions</p>
                                </div>
                            </Link>
                        </Button>
                         <Button variant="outline" className="w-full justify-start text-left h-auto py-3">
                             <div>
                                <p className="font-medium">Feedback</p>
                                <p className="text-sm text-muted-foreground">Send us your thoughts and suggestions</p>
                            </div>
                        </Button>
                    </CardContent>
                </Card>
              )}
            </div>
          </div>
        </main>
      </div>

       <Dialog open={showProfilePictureModal} onOpenChange={setShowProfilePictureModal}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Change Profile Picture</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                        <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-4">Click to upload or drag and drop</p>
                        <input type="file" accept="image/*" onChange={handleProfilePictureUpload} className="hidden" id="profile-picture-upload" />
                        <label htmlFor="profile-picture-upload" className="inline-block">
                            <Button asChild><a>Choose File</a></Button>
                        </label>
                    </div>
                    <p className="text-xs text-muted-foreground text-center">Supported formats: JPG, PNG, GIF (max 5MB)</p>
                </div>
            </DialogContent>
        </Dialog>

        <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Delete Account?</DialogTitle>
                </DialogHeader>
                <p className="text-muted-foreground">
                Are you sure you want to delete your account? This action cannot be undone. All your data, progress, and
                credits will be permanently deleted.
                </p>
                <div className="flex gap-4 justify-end pt-4">
                    <Button variant="ghost" onClick={() => setShowDeleteConfirm(false)}>Cancel</Button>
                    <Button variant="destructive" onClick={handleDeleteAccount}>Delete Account</Button>
                </div>
            </DialogContent>
        </Dialog>
    </div>
  )
}

    