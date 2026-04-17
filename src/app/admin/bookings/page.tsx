"use client";

import { useState } from "react";
import Image from "next/image";
import { useBooking } from "@/lib/booking-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const statusColors: Record<string, string> = {
  confirmed: "bg-blue-100 text-blue-700",
  "checked-in": "bg-green-100 text-green-700",
  waitlist: "bg-yellow-100 text-yellow-700",
  cancelled: "bg-red-50 text-red-500",
  completed: "bg-gray-100 text-gray-500",
};

const statusFilters = ["All", "Confirmed", "Checked-in", "Waitlist", "Cancelled", "Completed"];
const classFilters = ["All Classes", "Iron Capacity", "Kinetic Flow", "Hypertrophy Lab", "Afterburn HIIT", "Power Surge"];

export default function BookingsPage() {
  const { bookings, toggleCheckIn, cancelBooking } = useBooking();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All Classes");

  const filtered = bookings.filter((b) => {
    const matchesSearch = b.className.toLowerCase().includes(search.toLowerCase()) || b.trainer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || b.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesClass = classFilter === "All Classes" || b.className === classFilter;
    return matchesSearch && matchesStatus && matchesClass;
  });

  const confirmedCount = bookings.filter((b) => b.status === "confirmed").length;
  const checkedInCount = bookings.filter((b) => b.status === "checked-in").length;
  const cancelledCount = bookings.filter((b) => b.status === "cancelled").length;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Manage Bookings</h1>
          <p className="text-gray-500 text-sm mt-1">Track and manage all member bookings and check-ins.</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-blue-50 text-blue-700 text-xs tracking-widest px-3 py-1.5">{confirmedCount} CONFIRMED</Badge>
          <Badge className="bg-green-50 text-green-700 text-xs tracking-widest px-3 py-1.5">{checkedInCount} CHECKED-IN</Badge>
          <Badge className="bg-red-50 text-red-500 text-xs tracking-widest px-3 py-1.5">{cancelledCount} CANCELLED</Badge>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search class or trainer..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 h-10 bg-white border-gray-200 rounded-lg text-sm" />
        </div>
        <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="h-10 bg-white border border-gray-200 rounded-lg text-sm px-3 text-gray-600 min-w-[160px]">
          {classFilters.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
      </div>

      {/* Status Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {statusFilters.map((f) => (
          <button
            key={f}
            onClick={() => setStatusFilter(f)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
              statusFilter === f
                ? "bg-accent text-white shadow-md shadow-accent/20"
                : "bg-white text-gray-500 border border-gray-200 hover:border-accent hover:text-accent"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Booking ID</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Class</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Trainer</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Date</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Time</th>
              <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Status</th>
              <th className="text-right py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((booking) => (
              <tr key={booking.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="py-3.5 px-5 font-mono text-xs text-gray-400">{booking.id}</td>
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg overflow-hidden">
                      <Image src={booking.classImage} alt={booking.className} width={32} height={32} className="object-cover w-full h-full" />
                    </div>
                    <span className="text-sm font-medium text-navy">{booking.className}</span>
                  </div>
                </td>
                <td className="py-3.5 px-5 text-sm text-gray-600">{booking.trainer}</td>
                <td className="py-3.5 px-5 text-sm text-gray-500">{booking.date}</td>
                <td className="py-3.5 px-5 text-sm text-gray-500">{booking.time}</td>
                <td className="py-3.5 px-5">
                  <Badge className={`${statusColors[booking.status]} text-[10px] tracking-widest uppercase`}>
                    {booking.status}
                  </Badge>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {(booking.status === "confirmed" || booking.status === "checked-in") && (
                      <Button
                        size="sm"
                        onClick={() => toggleCheckIn(booking.id)}
                        className={`text-xs font-heading tracking-widest h-8 rounded-lg transition-all duration-300 ${
                          booking.status === "checked-in"
                            ? "bg-green-100 text-green-700 hover:bg-green-200 border border-green-200"
                            : "bg-accent hover:bg-accent-dark text-white shadow-sm"
                        }`}
                        variant={booking.status === "checked-in" ? "outline" : "default"}
                      >
                        {booking.status === "checked-in" ? "✓ CHECKED IN" : "CHECK IN"}
                      </Button>
                    )}
                    {booking.status === "confirmed" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => cancelBooking(booking.id)}
                        className="text-xs font-heading tracking-widest h-8 rounded-lg border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600"
                      >
                        CANCEL
                      </Button>
                    )}
                    {booking.status === "cancelled" && (
                      <span className="text-xs text-gray-400 italic">Cancelled</span>
                    )}
                    {booking.status === "completed" && (
                      <span className="text-xs text-gray-400">✓ Done</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No bookings match your filters.</p>
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">Showing {filtered.length} of {bookings.length} entries</p>
          <div className="flex gap-1">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${p === 1 ? "bg-accent text-white" : "text-gray-500 hover:bg-gray-100"}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
