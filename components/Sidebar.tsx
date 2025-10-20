"use client";

import { Home, MessageSquare, Users, ChevronLeft, ChevronRight, HeartPulse } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/hooks/useRole";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Sidebar({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const { role, setRole } = useRole();

  const isActive = (path: string) => pathname === path;

  // Conditional nav items based on role
  const navItems = role === 'patient'
    ? [
        { label: "Dashboard", href: "/dashboard", icon: Home },
        { label: "AI Assistant", href: "/dashboard/assistant", icon: MessageSquare },
      ]
    : [
        { label: "Dashboard", href: "/dashboard", icon: Home },
        { label: "Patient Lookup", href: "/dashboard/patients", icon: Users },
        { label: "AI Assistant", href: "/dashboard/assistant", icon: MessageSquare },
      ];

  return (
    <aside
      className={`${
        open ? "w-64" : "w-20"
      } bg-white dark:bg-gray-900 shadow-xl fixed left-0 top-0 h-screen p-4 flex flex-col transition-all duration-300 border-r border-gray-200 dark:border-gray-800 z-20 overflow-y-auto`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center p-3 mb-6 text-sm font-semibold hover:bg-purple-50 dark:hover:bg-gray-800 rounded-xl transition-all cursor-pointer group border border-gray-200 dark:border-gray-700"
        aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
      >
        {open ? (
          <>
            <ChevronLeft size={20} className="mr-2 text-purple-600 dark:text-purple-400 group-hover:-translate-x-1 transition-transform" />
            <span className="text-gray-700 dark:text-gray-300">Collapse</span>
          </>
        ) : (
          <ChevronRight size={20} className="text-purple-600 dark:text-purple-400 group-hover:translate-x-1 transition-transform" />
        )}
      </button>

      {/* Logo/Title */}
      <div className={`mb-6 ${open ? 'px-2' : 'px-0 flex justify-center'}`}>
        {open ? (
          <>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
                <HeartPulse className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Nuraxi
              </h1>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 ml-1">Healthcare Portal</p>
          </>
        ) : (
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
            <HeartPulse className="h-6 w-6 text-white" />
          </div>
        )}
      </div>

      {/* Role Selector */}
      {open && (
        <div className="mb-6 px-2">
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 block">
            Your Role:
          </label>
          <Select value={role} onValueChange={(value) => setRole(value as 'patient' | 'clinician')}>
            <SelectTrigger className="w-full cursor-pointer border-purple-200 dark:border-purple-800 hover:border-purple-300 dark:hover:border-purple-700 transition-colors">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="patient" className="cursor-pointer">
                👤 Patient
              </SelectItem>
              <SelectItem value="clinician" className="cursor-pointer">
                👨‍⚕️ Clinician
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Collapsed Role Indicator */}
      {!open && (
        <div className="mb-6 flex justify-center">
          <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-lg cursor-pointer hover:scale-110 transition-transform" title={role === 'patient' ? 'Patient' : 'Clinician'}>
            {role === 'patient' ? '👤' : '👨‍⚕️'}
          </div>
        </div>
      )}

      {/* Navigation Links - Conditionally rendered based on role */}
      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer ${
                isActive(item.href)
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
              } ${!open && 'justify-center'}`}
            >
              <Icon size={20} />
              {open && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {open && (
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            © 2025 Nuraxi Healthcare Portal
          </p>
        </div>
      )}
    </aside>
  );
}