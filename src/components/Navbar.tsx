"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const navLinks = [
    { href: "#about", text: "About" },
    { href: "#features", text: "Features" },
    { href: "#pricing", text: "Pricing" },
    { href: "#faq", text: "FAQ" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 shadow-md backdrop-blur-lg" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-[97px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gray-900">CultureQuest</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.text} href={link.href}>
                <span className="text-base font-semibold text-gray-600 hover:text-gray-900 transition-colors">
                  {link.text}
                </span>
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" className="font-semibold">
                Sign In
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="rounded-full font-semibold px-6 bg-black text-white hover:bg-gray-800">
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? (
                <X className="w-7 h-7 text-gray-900" />
              ) : (
                <Menu className="w-7 h-7 text-gray-900" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white py-4 px-6 border-t">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link key={link.text} href={link.href}>
                <span className="text-lg font-semibold text-gray-700 hover:text-gray-900" onClick={() => setIsMobileMenuOpen(false)}>
                  {link.text}
                </span>
              </Link>
            ))}
            <div className="border-t pt-6 flex flex-col gap-4">
                <Link href="/dashboard">
                  <Button variant="outline" className="w-full font-semibold">
                    Sign In
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button className="w-full rounded-md font-semibold bg-black text-white hover:bg-gray-800">
                    Sign Up
                  </Button>
                </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

    