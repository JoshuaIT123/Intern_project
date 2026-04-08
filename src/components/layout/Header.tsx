"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { ThemeToggle, LanguageSwitcher } from "@/components/ui/ThemeLanguageToggles";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/live", label: "Live", isLive: true },
  { href: "/streaming", label: "Streaming" },
  { href: "/about", label: "About" },
  { href: "/agencies", label: "Agencies" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/partner", label: "Partner" },
  { href: "/volunteer", label: "Volunteer & Internship" },
  { href: "/advertise", label: "Advertise" },
  { href: "/book", label: "Book a Session" },
  { href: "/news-submission", label: "Give Us News" },
  { href: "/talent", label: "Talent Discovery" },
  { href: "/contact", label: "Contact" },
  { href: "/donate", label: "Donate", highlight: true },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const { resolvedTheme } = useTheme();
  const { t } = useLanguage();

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + "/");

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-sm dark:shadow-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900 dark:text-white leading-tight">NextGen Africa</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 leading-tight">Media Group</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.slice(0, 6).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  isActive(item.href)
                    ? "text-red-600 bg-red-50 dark:bg-red-900/20"
                    : "text-gray-700 dark:text-gray-300 hover:text-red-600 hover:bg-gray-50 dark:hover:bg-gray-800"
                } ${item.isLive ? "animate-pulse" : ""}`}
              >
                {item.isLive && (
                  <span className="w-2 h-2 bg-red-500 rounded-full" />
                )}
                {t(`nav.${item.label.toLowerCase().replace(/ & /g, "").replace(/ /g, "")}`) || item.label}
              </Link>
            ))}
            
            {/* More dropdown for remaining items */}
            <div className="relative group">
              <button className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-red-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-1">
                {t("nav.more") || "More"}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full right-0 mt-1 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 max-h-[70vh] overflow-y-auto">
                <div className="py-2">
                  {navItems.slice(6).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-4 py-2 text-sm transition-colors ${
                        item.highlight
                          ? "text-red-600 font-semibold hover:bg-red-50 dark:hover:bg-red-900/20"
                          : "text-gray-700 dark:text-gray-300 hover:text-red-600 hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    >
                      {t(`nav.${item.label.toLowerCase().replace(/ & /g, "").replace(/ /g, "")}`) || item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Right side - Theme, Language and Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            
            {/* Language Switcher */}
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
            
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-red-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-100 dark:border-gray-700">
            <div className="flex flex-col gap-1">
              {/* Mobile Theme and Language */}
              <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-100 dark:border-gray-700 mb-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">{t("theme.light") || "Theme"}:</span>
                <ThemeToggle />
                <div className="ml-auto">
                  <LanguageSwitcher />
                </div>
              </div>

              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                    item.highlight
                      ? "text-red-600 bg-red-50 dark:bg-red-900/20"
                      : isActive(item.href)
                      ? "text-red-600 bg-red-50 dark:bg-red-900/20"
                      : "text-gray-700 dark:text-gray-300 hover:text-red-600 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                >
                  {item.isLive && (
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  )}
                  {t(`nav.${item.label.toLowerCase().replace(/ & /g, "").replace(/ /g, "")}`) || item.label}
                </Link>
              ))}
              
              {isAuthenticated && (
                <>
                  <div className="my-2 border-t border-gray-100 dark:border-gray-700" />
                  <Link
                    href="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-red-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center text-sm font-medium text-white">
                      {(user?.name?.[0] || "U").toUpperCase()}
                    </div>
                    {user?.name || "Profile"}
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-left"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
