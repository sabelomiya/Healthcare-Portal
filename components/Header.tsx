"use client";

import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, signOut, User } from "firebase/auth";
import { Moon, Sun, Menu, LogOut } from "lucide-react";
import Image from "next/image";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header({
  onToggleSidebar,
}: {
  onToggleSidebar: () => void;
}) {
  const [user, setUser] = useState<User | null>(null);
  const { idToken } = useAuth();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) {
        console.log('User loaded:', {
          name: u.displayName,
          email: u.email,
          photo: u.photoURL
        });
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const handleSignOut = async () => {
    const auth = getAuth();
    await signOut(auth);
    window.location.href = "/signin";
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', String(newDarkMode));
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-10 transition-colors duration-300">
      {/* Left side - Mobile menu toggle */}
      <button
        onClick={onToggleSidebar}
        className="md:hidden text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-lg transition-all cursor-pointer hover:scale-105"
        aria-label="Toggle sidebar"
      >
        <Menu size={24} />
      </button>

      {/* Spacer to push right items to the right */}
      <div className="flex-1 md:block hidden"></div>

      {/* Right side - Theme toggle and User Menu */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Theme Toggle */}
        <button 
          onClick={toggleDarkMode} 
          className="p-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all cursor-pointer hover:scale-105"
          aria-label="Toggle dark mode"
        >
          {darkMode ? (
            <Sun size={20} className="text-yellow-500" />
          ) : (
            <Moon size={20} className="text-gray-600 dark:text-gray-400" />
          )}
        </button>

        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="relative group cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 rounded-full">
                {user.photoURL ? (
                  <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-purple-500 ring-offset-2 dark:ring-offset-gray-900 group-hover:ring-4 transition-all">
                    <Image
                      src={user.photoURL}
                      alt={user.displayName || user.email || "User avatar"}
                      fill
                      sizes="40px"
                      className="object-cover"
                      priority
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-semibold text-white shadow-lg group-hover:scale-110 transition-transform ring-2 ring-purple-500 ring-offset-2 dark:ring-offset-gray-900">
                    {user.displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel>
                <div className="flex items-center gap-3">
                  {user.photoURL ? (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-purple-500">
                      <Image
                        src={user.photoURL}
                        alt={user.displayName || user.email || "User avatar"}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg font-semibold text-white shadow-lg">
                      {user.displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "U"}
                    </div>
                  )}
                  <div className="flex flex-col">
                    {user.displayName && (
                      <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {user.displayName}
                      </span>
                    )}
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {user.email}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              {/* ID Token Display */}
              {idToken && (
                <>
                  <DropdownMenuLabel>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="font-semibold">ID Token:</span>
                      </div>
                      <code className="block text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-2 rounded border border-green-200 dark:border-green-800 font-mono break-all">
                        {idToken.substring(0, 10)}...
                      </code>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                </>
              )}

              {/* Sign Out */}
              <DropdownMenuItem
                onClick={handleSignOut}
                className="cursor-pointer text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400 focus:bg-red-50 dark:focus:bg-red-900/20"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}