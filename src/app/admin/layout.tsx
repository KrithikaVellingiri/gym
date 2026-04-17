"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Dumbbell as ClassesIcon,
  UserCog,
  CalendarDays,
  BarChart3,
  Settings,
  Bell,
  HelpCircle,
  Search,
  UserPlus,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const sidebarLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/members", label: "Members", icon: Users },
  { href: "/admin/classes", label: "Classes", icon: ClassesIcon },
  { href: "/admin/trainers", label: "Trainers", icon: UserCog },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/admin/revenue", label: "Revenue", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen flex bg-[#F8F8FA]">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-56 bg-white min-h-screen fixed left-0 top-0 border-r border-gray-200">
        {/* Logo */}
        <div className="p-5 pb-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <ClassesIcon className="h-4 w-4 text-white" />
            </div>
            <div>
              <span className="font-heading text-navy text-base font-bold tracking-wider block leading-none">
                IRONEDGE
              </span>
              <span className="text-[9px] text-gray-400 tracking-widest uppercase">
                Gym Admin Dashboard
              </span>
            </div>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 py-2 px-3">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-0.5 ${
                  active
                    ? "bg-accent text-white shadow-md shadow-accent/20"
                    : "text-gray-500 hover:text-navy hover:bg-gray-50"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom CTA */}
        <div className="p-3">
          <Button className="w-full bg-accent hover:bg-accent-dark text-white font-heading text-xs tracking-widest rounded-lg h-10 shadow-md shadow-accent/20">
            <UserPlus className="h-4 w-4 mr-2" />
            Add New Member
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-56">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="flex items-center justify-between h-14 px-6">
            {/* Mobile logo */}
            <div className="lg:hidden flex items-center gap-2">
              <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center">
                <ClassesIcon className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-heading text-navy text-sm font-bold tracking-wider">ADMIN</span>
            </div>

            {/* Search */}
            <div className="hidden sm:flex items-center flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search analytics or members..."
                  className="pl-10 h-9 bg-gray-50 border-gray-200 rounded-lg text-sm"
                />
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-2">
              <span className="hidden md:block text-sm font-semibold text-navy mr-2">Iron Temple HQ</span>
              <button className="relative p-2 text-gray-400 hover:text-navy transition-colors rounded-lg hover:bg-gray-50">
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
              </button>
              <button className="p-2 text-gray-400 hover:text-navy transition-colors rounded-lg hover:bg-gray-50">
                <HelpCircle className="h-[18px] w-[18px]" />
              </button>
              <div className="flex items-center gap-2 ml-1 pl-3 border-l border-gray-200">
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-semibold text-navy leading-none">Iron Temple HQ</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Administrator</p>
                </div>
                <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-gray-100">
                  <Image
                    src="https://randomuser.me/api/portraits/men/75.jpg"
                    alt="Admin"
                    width={32}
                    height={32}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Nav */}
          <div className="lg:hidden flex border-t border-gray-100 overflow-x-auto">
            {sidebarLinks.slice(0, 5).map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active ? "text-accent border-b-2 border-accent" : "text-gray-500 hover:text-navy"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {link.label}
                </Link>
              );
            })}
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
