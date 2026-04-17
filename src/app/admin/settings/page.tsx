"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Building2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [gymName, setGymName] = useState("Iron Temple HQ");
  const [email, setEmail] = useState("admin@ironedge.in");
  const [phone, setPhone] = useState("+91 98765-43210");
  const [address, setAddress] = useState("42, MG Road, Indiranagar, Bangalore 560038");
  const [essentialPrice, setEssentialPrice] = useState("2999");
  const [proPrice, setProPrice] = useState("4999");
  const [elitePrice, setElitePrice] = useState("7999");

  const [toggles, setToggles] = useState({
    autoRenewal: true,
    emailNotifications: true,
    smsNotifications: false,
    waitlistAutoFill: true,
    guestPasses: true,
    peakHourAlerts: true,
  });

  const toggle = (key: keyof typeof toggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Settings</h1>
          <p className="text-gray-500 text-sm mt-1">Configure gym details, pricing, and feature preferences.</p>
        </div>
        <Button className="bg-accent hover:bg-accent-dark text-white font-heading text-xs tracking-widest h-10 rounded-lg shadow-md shadow-accent/20">
          <Save className="h-4 w-4 mr-2" /> Save All Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gym Details */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Building2 className="h-5 w-5 text-accent" />
            </div>
            <h2 className="font-heading text-lg font-bold text-navy">Gym Details</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Gym Name</label>
              <Input value={gymName} onChange={(e) => setGymName(e.target.value)} className="h-11 bg-gray-50 border-gray-200 rounded-lg" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Admin Email</label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 bg-gray-50 border-gray-200 rounded-lg" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Phone</label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="h-11 bg-gray-50 border-gray-200 rounded-lg" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Address</label>
              <Input value={address} onChange={(e) => setAddress(e.target.value)} className="h-11 bg-gray-50 border-gray-200 rounded-lg" />
            </div>
          </div>
        </div>

        {/* Membership Pricing */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <span className="text-accent font-bold text-sm">₹</span>
            </div>
            <h2 className="font-heading text-lg font-bold text-navy">Membership Pricing</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Essential (Monthly)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                <Input value={essentialPrice} onChange={(e) => setEssentialPrice(e.target.value)} className="h-11 bg-gray-50 border-gray-200 rounded-lg pl-7" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Pro (Monthly)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                <Input value={proPrice} onChange={(e) => setProPrice(e.target.value)} className="h-11 bg-gray-50 border-gray-200 rounded-lg pl-7" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Elite (Monthly)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">₹</span>
                <Input value={elitePrice} onChange={(e) => setElitePrice(e.target.value)} className="h-11 bg-gray-50 border-gray-200 rounded-lg pl-7" />
              </div>
            </div>
          </div>
        </div>

        {/* Feature Toggles */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="font-heading text-lg font-bold text-navy mb-6">Feature Toggles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(toggles).map(([key, val]) => (
              <button
                key={key}
                onClick={() => toggle(key as keyof typeof toggles)}
                className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${val ? "border-accent bg-accent/5" : "border-gray-200 hover:border-gray-300"}`}
              >
                <span className="text-sm font-medium text-navy capitalize">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </span>
                <div className={`w-10 h-6 rounded-full relative transition-colors ${val ? "bg-accent" : "bg-gray-300"}`}>
                  <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${val ? "left-[18px]" : "left-0.5"}`} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
