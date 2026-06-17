'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Search, User, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <header className="w-screen max-w-full">
      <div className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-10 items-center justify-between">
            {/* Left: Utility Links */}
            <nav className="hidden sm:flex gap-6">
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                How to use
              </Link>
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Careers
              </Link>
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Blogs
              </Link>
            </nav>

            {/* Right: Utility Icons */}
            <div className="flex items-center gap-4 ml-auto">
              <Button
                variant="ghost"
                size="icon-xs"
                className="hover:text-foreground"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-xs"
                className="hover:text-foreground"
                aria-label="User account"
              >
                <User className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-xs"
                className="hover:text-foreground"
                aria-label="Shopping cart"
              >
                <ShoppingCart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Brand */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
                B
              </div>
              <span className="text-lg font-semibold text-foreground hidden sm:inline">
                Buy Everything
              </span>
            </Link>

            {/* Center: Navigation (Desktop) */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Home
              </Link>
              <div className="w-px h-5 bg-border" />
              <Link
                href="/products"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Products
              </Link>
              <div className="w-px h-5 bg-border" />
              <Link
                href="/"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                About Us
              </Link>
              <div className="w-px h-5 bg-border" />
              <Link
                href="/"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Contact Us
              </Link>
            </nav>

            {/* Right: Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={toggleMenu}
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                {isOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isOpen && (
            <nav className="md:hidden border-t border-border py-4">
              <div className="space-y-3">
                <Link
                  href="/"
                  className="block text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/products"
                  className="block text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Products
                </Link>
                <Link
                  href="/"
                  className="block text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  href="/"
                  className="block text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
