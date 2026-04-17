"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Download, UserPlus, Star, CalendarDays, AlertTriangle, TrendingUp } from "lucide-react";

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  plan: "ESSENTIAL" | "PRO" | "ELITE";
  status: "Active" | "Frozen" | "Expired";
  expiryDate: string;
  expiryNote: string;
  bookings: number;
  avatar: string;
}

const members: Member[] = [
  { id: "KM-8829", name: "Priya Sharma", email: "priya.s@example.com", phone: "+91 98765-43210", plan: "ELITE", status: "Active", expiryDate: "Dec 14, 2024", expiryNote: "Renewed via Auto-pay", bookings: 48, avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  { id: "KM-9012", name: "Arjun Mehta", email: "arjun.m@vibe.net", phone: "+91 87654-32109", plan: "PRO", status: "Frozen", expiryDate: "Jan 02, 2025", expiryNote: "Paused on Nov 15", bookings: 12, avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
  { id: "KM-7741", name: "Sneha Kulkarni", email: "sneha.k@outlook.com", phone: "+91 76543-21098", plan: "ESSENTIAL", status: "Expired", expiryDate: "Nov 01, 2023", expiryNote: "Overdue by 14 days", bookings: 92, avatar: "https://randomuser.me/api/portraits/women/65.jpg" },
  { id: "KM-8850", name: "Rajesh Gupta", email: "rajesh.g@global.co", phone: "+91 65432-10987", plan: "ELITE", status: "Active", expiryDate: "Aug 20, 2025", expiryNote: "Annual Pre-paid", bookings: 115, avatar: "https://randomuser.me/api/portraits/men/52.jpg" },
  { id: "KM-6623", name: "Kavitha Menon", email: "kavitha.m@mail.com", phone: "+91 54321-09876", plan: "PRO", status: "Active", expiryDate: "Mar 15, 2025", expiryNote: "Monthly", bookings: 34, avatar: "https://randomuser.me/api/portraits/women/33.jpg" },
  { id: "KM-5504", name: "Vikram Reddy", email: "vikram.r@tech.in", phone: "+91 43210-98765", plan: "ELITE", status: "Active", expiryDate: "Jul 08, 2025", expiryNote: "Annual Pre-paid", bookings: 67, avatar: "https://randomuser.me/api/portraits/men/41.jpg" },
  { id: "KM-4487", name: "Ananya Iyer", email: "ananya.i@corp.com", phone: "+91 32109-87654", plan: "ESSENTIAL", status: "Frozen", expiryDate: "Feb 28, 2025", expiryNote: "Paused on Dec 10", bookings: 8, avatar: "https://randomuser.me/api/portraits/women/29.jpg" },
  { id: "KM-3398", name: "Rohit Kapoor", email: "rohit.k@fitness.in", phone: "+91 21098-76543", plan: "PRO", status: "Active", expiryDate: "Apr 22, 2025", expiryNote: "Monthly", bookings: 56, avatar: "https://randomuser.me/api/portraits/men/36.jpg" },
];

const planColors: Record<string, string> = {
  ELITE: "bg-red-50 text-red-600 border-red-200",
  PRO: "bg-blue-50 text-blue-600 border-blue-200",
  ESSENTIAL: "bg-gray-50 text-gray-600 border-gray-200",
};

const statusColors: Record<string, string> = {
  Active: "text-green-600",
  Frozen: "text-cyan-500",
  Expired: "text-red-500",
};

export default function MembersPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const activeCount = members.filter((m) => m.status === "Active").length;
  const frozenCount = members.filter((m) => m.status === "Frozen").length;
  const expiredCount = members.filter((m) => m.status === "Expired").length;

  const filtered = members.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || m.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Manage Members</h1>
          <p className="text-gray-500 text-sm mt-1">Central control for all your athletic community data.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="font-heading text-xs tracking-widest h-10 rounded-lg">
            <Download className="h-4 w-4 mr-2" /> Export CSV
          </Button>
          <Button className="bg-accent hover:bg-accent-dark text-white font-heading text-xs tracking-widest h-10 rounded-lg shadow-md shadow-accent/20">
            <UserPlus className="h-4 w-4 mr-2" /> Add New Member
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {[
          { label: `All Members (${members.length})`, value: "All" },
          { label: `Active (${activeCount})`, value: "Active" },
          { label: `Frozen (${frozenCount})`, value: "Frozen" },
          { label: `Expired (${expiredCount})`, value: "Expired" },
        ].map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              filter === f.value
                ? "bg-accent text-white shadow-md shadow-accent/20"
                : "bg-white text-gray-500 border border-gray-200 hover:border-accent"
            }`}
          >
            {f.label}
          </button>
        ))}
        <div className="flex-1" />
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search by name, email" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 h-9 bg-white border-gray-200 rounded-lg text-sm" />
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto mb-8">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Member Name</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Contact</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Plan</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Status</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Expiry Date</th>
              <th className="text-center py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Bookings</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <tr key={m.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="py-4 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-gray-100">
                      <Image src={m.avatar} alt={m.name} width={40} height={40} className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy">{m.name}</p>
                      <p className="text-[10px] text-gray-400">#{m.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-5">
                  <p className="text-sm text-navy">{m.email}</p>
                  <p className="text-xs text-gray-400">{m.phone}</p>
                </td>
                <td className="py-4 px-5">
                  <Badge className={`${planColors[m.plan]} text-[10px] tracking-widest border`}>{m.plan}</Badge>
                </td>
                <td className="py-4 px-5">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${m.status === "Active" ? "bg-green-500" : m.status === "Frozen" ? "bg-cyan-400" : "bg-red-500"}`} />
                    <span className={`text-sm font-medium ${statusColors[m.status]}`}>{m.status}</span>
                  </div>
                </td>
                <td className="py-4 px-5">
                  <p className={`text-sm ${m.status === "Expired" ? "text-red-500 font-semibold" : "text-navy"}`}>{m.expiryDate}</p>
                  <p className={`text-[10px] ${m.status === "Expired" ? "text-red-400 italic" : "text-gray-400"}`}>{m.expiryNote}</p>
                </td>
                <td className="py-4 px-5 text-center">
                  <span className="text-sm font-bold text-navy bg-gray-50 inline-block px-3 py-1 rounded-lg">{m.bookings}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">Showing {filtered.length} of {members.length} entries</p>
          <div className="flex gap-1">
            {[1, 2, 3].map((p) => (
              <button key={p} className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${p === 1 ? "bg-accent text-white" : "text-gray-500 hover:bg-gray-100"}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPIBottom icon={<TrendingUp className="h-5 w-5 text-green-600" />} value="982" label="Active Members" badge="+12% vs LY" badgeColor="text-green-600" />
        <KPIBottom icon={<Star className="h-5 w-5 text-accent" />} value="65%" label="Elite Tier Members" badge="Top Plan" badgeColor="text-accent" />
        <KPIBottom icon={<CalendarDays className="h-5 w-5 text-blue-600" />} value="4.2k" label="Total Bookings" badge="Last 30d" badgeColor="text-gray-500" />
        <KPIBottom icon={<AlertTriangle className="h-5 w-5 text-red-500" />} value="18" label="Expiring Soon" badge="High Risk" badgeColor="text-red-500" />
      </div>
    </div>
  );
}

function KPIBottom({ icon, value, label, badge, badgeColor }: {
  icon: React.ReactNode; value: string; label: string; badge: string; badgeColor: string;
}) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        {icon}
        <span className={`text-xs font-bold ${badgeColor}`}>{badge}</span>
      </div>
      <p className="font-heading text-2xl font-bold text-navy">{value}</p>
      <p className="text-xs text-gray-400">{label}</p>
    </div>
  );
}
