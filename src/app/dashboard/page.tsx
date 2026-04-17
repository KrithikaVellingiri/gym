"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { userProfile } from "@/lib/data";
import { useBooking } from "@/lib/booking-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  CalendarDays,
  Flame,
  CreditCard,
  ArrowRight,
  Clock,
  User,
  Dumbbell,
} from "lucide-react";

export default function DashboardPage() {
  const { bookings, cancelBooking } = useBooking();

  const upcoming = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "waitlist"
  );
  const completed = bookings.filter((b) => b.status === "completed");

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-navy py-12">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-white/50 text-sm uppercase tracking-widest">
                Welcome back
              </p>
              <h1 className="font-heading text-3xl font-bold text-white mt-1">
                {userProfile.name}
              </h1>
            </div>
            <Badge className="bg-accent text-white font-heading tracking-widest text-xs px-4 py-1.5 w-fit">
              {userProfile.plan} MEMBER
            </Badge>
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto section-padding">
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <StatCard
              icon={<CreditCard className="h-5 w-5" />}
              label="Current Plan"
              value={userProfile.plan}
              sub={`Since ${userProfile.memberSince}`}
            />
            <StatCard
              icon={<CalendarDays className="h-5 w-5" />}
              label="Next Renewal"
              value={userProfile.renewalDate}
              sub="Auto-renewal active"
            />
            <StatCard
              icon={<Dumbbell className="h-5 w-5" />}
              label="Sessions This Month"
              value={String(userProfile.sessionsThisMonth)}
              sub="Above average"
            />
            <StatCard
              icon={<Flame className="h-5 w-5" />}
              label="Current Streak"
              value={`${userProfile.streak} Days`}
              sub="Keep it going!"
            />
          </div>

          {/* Upcoming Bookings */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-navy uppercase tracking-wide">
                Upcoming Sessions
              </h2>
              <Link href="/classes">
                <Button
                  variant="outline"
                  size="sm"
                  className="font-heading text-xs tracking-widest border-accent text-accent hover:bg-accent hover:text-white"
                >
                  BOOK MORE
                </Button>
              </Link>
            </div>

            {upcoming.length === 0 ? (
              <div className="bg-white rounded-xl p-8 border border-gray-100 text-center">
                <p className="text-gray-400 mb-4">No upcoming sessions. Book a class!</p>
                <Link href="/classes">
                  <Button className="bg-accent hover:bg-accent-dark text-white font-heading text-xs tracking-widest rounded-lg">
                    BROWSE CLASSES
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {upcoming.map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-heading text-lg font-bold text-navy uppercase">
                        {booking.className}
                      </h3>
                      <Badge
                        variant={booking.status === "confirmed" ? "default" : "secondary"}
                        className={`text-[10px] tracking-widest uppercase ${
                          booking.status === "confirmed"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {booking.status}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays className="h-4 w-4 text-accent" />
                        {booking.date}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="h-4 w-4 text-accent" />
                        {booking.time}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <User className="h-4 w-4 text-accent" />
                        {booking.trainer}
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-4 font-heading text-xs tracking-widest border-gray-200 text-gray-500 hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-all duration-300"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      CANCEL BOOKING
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past Sessions */}
          <div>
            <h2 className="font-heading text-xl font-bold text-navy uppercase tracking-wide mb-6">
              Completed Sessions
            </h2>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              {completed.map((booking, i) => (
                <div
                  key={booking.id}
                  className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                    i < completed.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Dumbbell className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold text-navy uppercase">
                        {booking.className}
                      </p>
                      <p className="text-xs text-gray-400">
                        {booking.trainer} · {booking.date}
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-gray-100 text-gray-500 text-[10px] tracking-widest uppercase">
                    COMPLETED
                  </Badge>
                </div>
              ))}
              {completed.length === 0 && (
                <div className="p-8 text-center text-gray-400">No completed sessions yet.</div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
            <Link
              href="/classes"
              className="bg-accent rounded-xl p-6 text-white hover:bg-accent-dark transition-all duration-300 flex items-center justify-between shadow-lg shadow-accent/20 hover:shadow-xl"
            >
              <div>
                <h3 className="font-heading text-lg font-bold uppercase">
                  Book a Class
                </h3>
                <p className="text-white/70 text-sm mt-1">
                  Browse the full schedule
                </p>
              </div>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/trainers"
              className="bg-navy rounded-xl p-6 text-white hover:bg-navy-light transition-all duration-300 flex items-center justify-between shadow-lg hover:shadow-xl"
            >
              <div>
                <h3 className="font-heading text-lg font-bold uppercase">
                  Find a Trainer
                </h3>
                <p className="text-white/70 text-sm mt-1">
                  Connect with our specialists
                </p>
              </div>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-all duration-300">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
          {icon}
        </div>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
          {label}
        </span>
      </div>
      <p className="font-heading text-xl font-bold text-navy">{value}</p>
      <p className="text-xs text-gray-400 mt-1">{sub}</p>
    </div>
  );
}
