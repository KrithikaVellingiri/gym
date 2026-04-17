"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export interface UserBooking {
  id: string;
  className: string;
  classImage: string;
  trainer: string;
  date: string;
  time: string;
  status: "confirmed" | "waitlist" | "cancelled" | "checked-in" | "completed";
  category: string;
  bookedAt: string;
}

interface BookingContextType {
  bookings: UserBooking[];
  addBooking: (booking: Omit<UserBooking, "id" | "status" | "bookedAt">) => void;
  cancelBooking: (id: string) => void;
  toggleCheckIn: (id: string) => void;
  getBookingsByStatus: (status: string) => UserBooking[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const initialBookings: UserBooking[] = [
  { id: "B001", className: "Iron Capacity", classImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop", trainer: "Arjun Mehta", date: "2024-09-14", time: "06:00 — 07:15", status: "confirmed", category: "METCON", bookedAt: "2024-09-10" },
  { id: "B002", className: "Kinetic Flow", classImage: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=300&fit=crop", trainer: "Meera Nair", date: "2024-09-14", time: "12:00 — 13:00", status: "checked-in", category: "RECOVERY", bookedAt: "2024-09-11" },
  { id: "B003", className: "Hypertrophy Lab", classImage: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop", trainer: "Rohit Kapoor", date: "2024-09-14", time: "08:30 — 09:45", status: "confirmed", category: "STRENGTH", bookedAt: "2024-09-12" },
  { id: "B004", className: "Olympic Engine", classImage: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=300&fit=crop", trainer: "Priya Sharma", date: "2024-09-14", time: "17:00 — 18:30", status: "cancelled", category: "POWER", bookedAt: "2024-09-09" },
  { id: "B005", className: "Afterburn HIIT", classImage: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=300&fit=crop", trainer: "Deepika Patel", date: "2024-09-14", time: "19:00 — 20:00", status: "confirmed", category: "HIIT", bookedAt: "2024-09-13" },
  { id: "B006", className: "Power Surge", classImage: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&h=300&fit=crop", trainer: "Karthik Joshi", date: "2024-09-15", time: "07:00 — 08:00", status: "confirmed", category: "STRENGTH", bookedAt: "2024-09-12" },
  { id: "B007", className: "Flexibility Reset", classImage: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=300&fit=crop", trainer: "Vikram Reddy", date: "2024-09-15", time: "10:00 — 11:00", status: "waitlist", category: "RECOVERY", bookedAt: "2024-09-14" },
  { id: "B008", className: "Iron Capacity", classImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop", trainer: "Arjun Mehta", date: "2024-09-13", time: "06:00 — 07:15", status: "completed", category: "METCON", bookedAt: "2024-09-08" },
  { id: "B009", className: "Afterburn HIIT", classImage: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=300&fit=crop", trainer: "Deepika Patel", date: "2024-09-12", time: "19:00 — 20:00", status: "completed", category: "HIIT", bookedAt: "2024-09-06" },
  { id: "B010", className: "Kinetic Flow", classImage: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=300&fit=crop", trainer: "Meera Nair", date: "2024-09-12", time: "12:00 — 13:00", status: "completed", category: "RECOVERY", bookedAt: "2024-09-07" },
];

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<UserBooking[]>(initialBookings);

  const addBooking = useCallback((booking: Omit<UserBooking, "id" | "status" | "bookedAt">) => {
    const newBooking: UserBooking = {
      ...booking,
      id: `B${String(Date.now()).slice(-4)}`,
      status: "confirmed",
      bookedAt: new Date().toISOString().split("T")[0],
    };
    setBookings((prev) => [newBooking, ...prev]);
  }, []);

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b))
    );
  }, []);

  const toggleCheckIn = useCallback((id: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        if (b.status === "confirmed") return { ...b, status: "checked-in" as const };
        if (b.status === "checked-in") return { ...b, status: "confirmed" as const };
        return b;
      })
    );
  }, []);

  const getBookingsByStatus = useCallback((status: string) => {
    if (status === "all") return bookings;
    return bookings.filter((b) => b.status === status);
  }, [bookings]);

  return (
    <BookingContext.Provider value={{ bookings, addBooking, cancelBooking, toggleCheckIn, getBookingsByStatus }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within a BookingProvider");
  return context;
}
