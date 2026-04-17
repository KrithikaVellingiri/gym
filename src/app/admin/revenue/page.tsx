"use client";

import { useState } from "react";
import Image from "next/image";
import { revenueData, transactions } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, TrendingUp, Sparkles } from "lucide-react";

const periodOptions = ["Day", "Week", "Month"] as const;

const planBreakdown = [
  { plan: "Elite Tier", amount: "₹85.4k", color: "bg-accent", width: "w-full" },
  { plan: "Pro Tier", amount: "₹42.1k", color: "bg-accent/60", width: "w-3/5" },
  { plan: "Essential Tier", amount: "₹15.3k", color: "bg-accent/30", width: "w-1/4" },
];

const renewals = [
  { name: "Priya Sharma", date: "Sep 20", plan: "Elite", amount: "₹7,200", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Rajesh Gupta", date: "Sep 25", plan: "Pro", amount: "₹4,999", avatar: "https://randomuser.me/api/portraits/men/52.jpg" },
  { name: "Sneha K.", date: "Sep 27", plan: "Essential", amount: "₹2,999", avatar: "https://randomuser.me/api/portraits/women/65.jpg" },
  { name: "Vikram R.", date: "Sep 28", plan: "Elite", amount: "₹7,999", avatar: "https://randomuser.me/api/portraits/men/41.jpg" },
];

const statusColors: Record<string, string> = {
  completed: "bg-green-50 text-green-600",
  pending: "bg-yellow-50 text-yellow-600",
  refunded: "bg-red-50 text-red-500",
};

const paymentMethods = [
  { icon: "💳", label: "•••• 4242" },
  { icon: "🍎", label: "Apple Pay" },
  { icon: "💳", label: "•••• 6821" },
  { icon: "💳", label: "•••• 1109" },
];

export default function RevenuePage() {
  const [period, setPeriod] = useState<string>("Month");

  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));
  const lastMonthRevenue = revenueData[revenueData.length - 2]?.revenue || 0;
  const growth = ((revenueData[revenueData.length - 1].revenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Financial Performance</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time revenue analytics and transaction management.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="font-heading text-xs tracking-widest h-10 rounded-lg">
            <Download className="h-4 w-4 mr-2" /> Export CSV
          </Button>
          <Button className="bg-accent hover:bg-accent-dark text-white font-heading text-xs tracking-widest h-10 rounded-lg shadow-md shadow-accent/20">
            Last 30 Days
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Total Revenue</p>
            <div className="flex bg-gray-100 rounded-lg p-0.5">
              {periodOptions.map((p) => (
                <button key={p} onClick={() => setPeriod(p)} className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${period === p ? "bg-accent text-white shadow-sm" : "text-gray-500"}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <p className="font-heading text-3xl font-bold text-navy">₹{(totalRevenue / 1000).toFixed(0)}k</p>
          <div className="flex items-center gap-1.5 mt-1">
            <TrendingUp className="h-3.5 w-3.5 text-green-600" />
            <span className="text-xs font-medium text-green-600">+{growth}% from last month</span>
          </div>

          <div className="flex items-end justify-between gap-3 h-48 mt-6">
            {revenueData.map((d, i) => (
              <div key={d.month} className="flex flex-col items-center flex-1 gap-1.5">
                <div className="w-full rounded-t-lg transition-all duration-500 relative overflow-hidden" style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}>
                  <div className={`absolute inset-0 rounded-t-lg ${i >= revenueData.length - 2 ? "bg-accent" : "bg-accent/25"}`} />
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by Plan */}
        <div className="space-y-4">
          <div className="bg-navy rounded-xl p-5 text-white shadow-lg">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider">Revenue by Plan</h3>
            <div className="space-y-4 mt-4">
              {planBreakdown.map((p) => (
                <div key={p.plan}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white/70 text-xs">{p.plan}</span>
                    <span className="text-white text-xs font-bold">{p.amount}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${p.color} ${p.width}`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="text-white/50 text-[10px] tracking-widest uppercase">Projected End of Quarter</p>
              <p className="font-heading text-2xl font-bold text-white mt-1">₹2,14,000</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transactions Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <h2 className="font-heading text-lg font-bold text-navy">Recent Transactions</h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">Filter by:</span>
              <select className="h-8 bg-gray-50 border border-gray-200 rounded-lg text-xs px-2">
                <option>All Methods</option>
                <option>Card</option>
                <option>UPI</option>
              </select>
            </div>
          </div>
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Member Name</th>
                <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Plan</th>
                <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Amount</th>
                <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Method</th>
                <th className="text-left py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Status</th>
                <th className="text-right py-3 px-5 text-[10px] font-bold tracking-widest uppercase text-gray-400">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, i) => (
                <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center text-accent text-xs font-bold">
                        {tx.member.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium text-navy">{tx.member}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-xs text-gray-600">{tx.plan}</td>
                  <td className="py-3.5 px-5 text-sm font-semibold text-navy">₹{tx.amount.toLocaleString("en-IN")}</td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-1.5">
                      <span>{paymentMethods[i % paymentMethods.length].icon}</span>
                      <span className="text-xs text-gray-500">{paymentMethods[i % paymentMethods.length].label}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5">
                    <Badge className={`${statusColors[tx.status]} text-[10px] tracking-widest uppercase`}>
                      {tx.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <Button variant="ghost" size="sm" className="text-accent text-xs font-heading tracking-widest h-7">
                      Refund
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Renewals Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-base font-bold text-navy">Renewals</h3>
              <span className="text-accent text-xs font-bold tracking-widest">Next 7 Days</span>
            </div>
            <div className="mb-4">
              <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Projected Renewal Revenue</p>
              <p className="font-heading text-2xl font-bold text-navy mt-1">₹23,197</p>
            </div>
            <div className="space-y-3">
              {renewals.map((r) => (
                <div key={r.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-gray-100">
                    <Image src={r.avatar} alt={r.name} width={32} height={32} className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-navy truncate">{r.name}</p>
                    <p className="text-[10px] text-gray-400">{r.date} · {r.plan}</p>
                  </div>
                  <span className="text-sm font-bold text-navy">{r.amount}</span>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 font-heading text-xs tracking-widest h-9 rounded-lg border-accent text-accent hover:bg-accent/5">
              View All Renewals
            </Button>
          </div>

          {/* Revenue Opportunity */}
          <div className="bg-navy rounded-xl p-5 text-white shadow-lg">
            <Sparkles className="h-6 w-6 text-accent mb-3" />
            <h3 className="font-heading text-lg font-bold">Revenue Opportunity</h3>
            <p className="text-white/60 text-sm mt-1">12 members are eligible for an Elite Tier upgrade based on their class attendance.</p>
            <Button variant="outline" className="mt-4 border-accent text-accent hover:bg-accent hover:text-white font-heading text-xs tracking-widest rounded-lg">
              Run Campaign
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
