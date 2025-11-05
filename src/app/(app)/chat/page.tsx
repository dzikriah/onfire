
"use client"

import { useState } from "react"
import { MessageSquare, Menu, X, Globe } from "lucide-react"
import ChatSidebar from "@/components/ChatSidebar"
import ChatArea from "@/components/ChatArea"
import ChatInputBar from "@/components/ChatInputBar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { submitPrompt, type ChatState } from './actions'
import { useUser } from "@/firebase"
import { logActivity } from "@/lib/activity"


export interface Message {
  id: string
  content: string
  role: "user" | "model"
  timestamp: string
}

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "id", name: "Indonesia", flag: "🇮🇩" },
  { code: "ja", name: "Japan", flag: "🇯🇵" },
  { code: "ko", name: "Korea", flag: "🇰🇷" },
]

export default function AIExpatChatPage() {
  const { user, firestore } = useUser();
  const [messages, setMessages] = useState<Message[]>([
      {
        id: '1',
        content: 'Hello! I am Expat AI, your personal cultural consultant. How can I help you today with your workplace challenges?',
        role: 'model',
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [currentRole, setCurrentRole] = useState<string>("default")
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || !user || !firestore) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      role: "user",
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    }

    const newMessages = [...messages, newMessage]
    setMessages(newMessages)
    setIsTyping(true)
    setError(null);

    // Log user activity (fire-and-forget)
    logActivity(firestore, {
        userId: user.uid,
        type: 'chat',
        title: 'Expat AI Chat Message Sent',
        description: `User prompt: "${content.substring(0, 100)}${content.length > 100 ? '...' : ''}"`
    });

    const historyForAI = newMessages.slice(0, -1).map(msg => ({
        role: msg.role,
        content: msg.content
    }));

    const result: ChatState = await submitPrompt({
        history: historyForAI,
        prompt: content,
    });


    if (result.isError) {
        setError(result.errorMessage || 'An unknown error occurred.');
        const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: result.errorMessage || "An unknown error occurred. Please try again.",
            role: "model",
            timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        }
        setMessages((prev) => [...prev, errorMessage])
    } else {
        const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: result.response!,
            role: "model",
            timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        }
        setMessages((prev) => [...prev, aiMessage])
    }
    setIsTyping(false)
  }

  const currentLanguage = languages.find((lang) => lang.code === selectedLanguage) || languages[0]

  return (
    <div className="flex h-[calc(100vh-theme(spacing.12))]">
        <ChatSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onRoleChange={setCurrentRole} />
        <div className="flex-1 flex flex-col bg-card">
          {/* Mobile header */}
          <div className="lg:hidden border-b p-4 flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <MessageSquare className="w-5 h-5" />
            <h1 className="text-base font-semibold flex-1">Expat AI Consultant</h1>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 rounded-full">
                  <Globe className="w-4 h-4" />
                  <span className="text-lg">{currentLanguage.flag}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={`cursor-pointer ${selectedLanguage === lang.code ? "bg-accent" : ""}`}
                  >
                    <span className="text-lg mr-2">{lang.flag}</span>
                    <span>{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Desktop header with Menu button to reopen sidebar when closed */}
          <div className="hidden lg:flex border-b bg-card p-4 items-center justify-between">
            <div className="flex items-center gap-3">
              {!isSidebarOpen && (
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-secondary transition-colors"
                  aria-label="Open sidebar"
                >
                  <Menu className="w-5 h-5" />
                </button>
              )}
               <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                <h1 className="text-lg font-semibold">Expat AI Consultant</h1>
               </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 rounded-full">
                  <Globe className="w-4 h-4" />
                  <span className="text-lg">{currentLanguage.flag}</span>
                  <span className="hidden sm:inline">{currentLanguage.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={`cursor-pointer ${selectedLanguage === lang.code ? "bg-accent" : ""}`}
                  >
                    <span className="text-lg mr-2">{lang.flag}</span>
                    <span>{lang.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <ChatArea messages={messages} isTyping={isTyping} />
          <ChatInputBar onSendMessage={handleSendMessage} disabled={isTyping || !user} currentRole={currentRole} />
        </div>
      </div>
  )
}
