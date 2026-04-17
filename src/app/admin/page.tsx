"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useBooking } from "@/lib/booking-context";
import { revenueData, classes } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Users,
  TrendingUp,
  CalendarCheck,
  Dumbbell,
  ArrowRight,
  CalendarPlus,
  UserPlus,
  AlertTriangle,
} from "lucide-react";

export default function AdminDashboardPage() {
  const { bookings } = useBooking();
  const [chartPeriod, setChartPeriod] = useState<"weekly" | "monthly">("monthly");

  const todayBookings = bookings.filter((b) => b.status === "confirmed" || b.status === "checked-in");
  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));

  const upcomingClasses = classes.slice(0, 3);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-navy">Performance Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Real-time gym metrics and operational health.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard icon={<Users className="h-5 w-5" />} iconBg="bg-blue-50 text-blue-600" label="Total Active Members" value="1,284" badge="+12%" badgeColor="text-green-600" />
        <KPICard icon={<TrendingUp className="h-5 w-5" />} iconBg="bg-purple-50 text-purple-600" label="Revenue This Month" value={`₹${(totalRevenue / 6 / 1000).toFixed(1)}k`} badge="+8.4k" badgeColor="text-green-600" />
        <KPICard icon={<CalendarCheck className="h-5 w-5" />} iconBg="bg-orange-50 text-orange-600" label="Bookings Today" value={String(todayBookings.length)} badge="Busy" badgeColor="text-accent" />
        <KPICard icon={<Dumbbell className="h-5 w-5" />} iconBg="bg-red-50 text-red-600" label="Classes This Week" value={String(classes.length)} badge="Stable" badgeColor="text-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-heading text-lg font-bold text-navy">Revenue Growth</h2>
              <p className="text-gray-400 text-xs mt-0.5">Growth trajectory for the last 30 days</p>
            </div>
            <div className="flex bg-gray-100 rounded-lg p-0.5">
              <button
                onClick={() => setChartPeriod("weekly")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${chartPeriod === "weekly" ? "bg-white shadow-sm text-navy" : "text-gray-500"}`}
              >
                Weekly
              </button>
              <button
                onClick={() => setChartPeriod("monthly")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${chartPeriod === "monthly" ? "bg-accent text-white shadow-sm" : "text-gray-500"}`}
              >
                Monthly
              </button>
            </div>
          </div>
          <div className="flex items-end justify-between gap-3 h-44">
            {revenueData.map((d, i) => (
              <div key={d.month} className="flex flex-col items-center flex-1 gap-1.5">
                <div
                  className="w-full rounded-t-lg transition-all duration-500 relative overflow-hidden"
                  style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
                >
                  <div className={`absolute inset-0 rounded-t-lg ${i >= revenueData.length - 2 ? "bg-accent" : "bg-accent/30"}`} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Management Tools */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-heading text-base font-bold text-navy mb-4">Management Tools</h3>
            <div className="space-y-3">
              <Link href="/admin/classes" className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center">
                    <CalendarPlus className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">Add Class</p>
                    <p className="text-xs text-gray-400">Update the schedule</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-accent transition-colors" />
              </Link>
              <Link href="/admin/trainers" className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
                    <UserPlus className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">Add Trainer</p>
                    <p className="text-xs text-gray-400">Onboard new staff</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-accent transition-colors" />
              </Link>
            </div>
          </div>

          {/* Peak Hours Alert */}
          <div className="bg-accent rounded-xl p-5 text-white shadow-lg shadow-accent/20">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-xl font-bold">Peak Hours Approaching</h3>
            <p className="text-white/70 text-sm mt-1">6:00 PM tonight is 94% booked. Consider opening an overflow studio.</p>
          </div>
        </div>
      </div>

      {/* Upcoming Classes */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-heading text-lg font-bold text-navy">Upcoming Classes</h2>
          <Link href="/admin/classes" className="text-accent text-xs font-bold tracking-widest uppercase hover:text-accent-dark transition-colors">
            View Full Schedule
          </Link>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Class & Trainer</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Time & Duration</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Occupancy</th>
              <th className="text-right py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Action</th>
            </tr>
          </thead>
          <tbody>
            {upcomingClasses.map((cls) => {
              const occupancy = ((cls.totalSpots - cls.spotsLeft) / cls.totalSpots) * 100;
              const isFull = occupancy >= 100;
              return (
                <tr key={cls.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-gray-100">
                        <Image src={cls.trainerImage} alt={cls.trainer} width={36} height={36} className="object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy">{cls.name}</p>
                        <p className="text-xs text-gray-400">Coach {cls.trainer.split(" ")[0]}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-5">
                    <p className="text-sm font-medium text-navy">{cls.time}</p>
                    <p className="text-xs text-gray-400">75 MINS</p>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${isFull ? "bg-red-500" : "bg-accent"}`} style={{ width: `${Math.min(occupancy, 100)}%` }} />
                      </div>
                      <span className={`text-xs font-bold ${isFull ? "text-red-500" : "text-gray-500"}`}>
                        {cls.totalSpots - cls.spotsLeft}/{cls.totalSpots}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <Button variant="outline" size="sm" className="text-xs font-heading tracking-widest rounded-lg h-8">
                      Details
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KPICard({ icon, iconBg, label, value, badge, badgeColor }: {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string;
  badge: string;
  badgeColor: string;
}) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
        <span className={`text-xs font-bold ${badgeColor}`}>{badge}</span>
      </div>
      <p className="font-heading text-2xl font-bold text-navy">{value}</p>
      <p className="text-xs text-gray-400 mt-0.5">{label}</p>
    </div>
  );
}
