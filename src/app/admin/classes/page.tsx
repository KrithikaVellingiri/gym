"use client";

import { useState } from "react";
import Image from "next/image";
import { classes, trainers } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CalendarPlus } from "lucide-react";

const classTypes = ["HIIT", "YOGA", "STRENGTH"] as const;
const durations = ["30 Minutes", "45 Minutes", "60 Minutes", "75 Minutes", "90 Minutes"];
const recurrences = ["Weekly", "One-time"];

export default function AdminClassesPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [classTitle, setClassTitle] = useState("");
  const [classType, setClassType] = useState<string>("HIIT");
  const [selectedTrainer, setSelectedTrainer] = useState(trainers[0].id);
  const [duration, setDuration] = useState("45 Minutes");
  const [recurrence, setRecurrence] = useState("Weekly");
  const [maxCapacity, setMaxCapacity] = useState(25);

  const totalClasses = classes.length;
  const avgCapacity = Math.round(
    classes.reduce((s, c) => s + ((c.totalSpots - c.spotsLeft) / c.totalSpots) * 100, 0) / classes.length
  );

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Manage Classes</h1>
          <p className="text-gray-500 text-sm mt-1">Coordinate your weekly high-performance schedule.</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="bg-accent hover:bg-accent-dark text-white font-heading text-xs tracking-widest h-10 rounded-lg shadow-md shadow-accent/20">
          <CalendarPlus className="h-4 w-4 mr-2" /> Add New Class
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Total Classes</p>
          <div className="flex items-center gap-3 mt-2">
            <p className="font-heading text-3xl font-bold text-navy">{totalClasses}</p>
            <Badge className="bg-green-50 text-green-600 text-[10px] tracking-widest">LIVE NOW</Badge>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Avg. Capacity</p>
          <div className="flex items-center gap-3 mt-2">
            <p className="font-heading text-3xl font-bold text-navy">{avgCapacity}%</p>
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-accent rounded-full" style={{ width: `${avgCapacity}%` }} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Active Trainers</p>
          <div className="flex items-center gap-3 mt-2">
            <p className="font-heading text-3xl font-bold text-navy">{trainers.length}</p>
            <div className="flex -space-x-2">
              {trainers.slice(0, 4).map((t) => (
                <div key={t.id} className="w-7 h-7 rounded-full overflow-hidden ring-2 ring-white">
                  <Image src={t.image} alt={t.name} width={28} height={28} className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map((cls) => {
          const occupancy = ((cls.totalSpots - cls.spotsLeft) / cls.totalSpots) * 100;
          return (
            <div key={cls.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300">
              <div className="relative h-32 overflow-hidden">
                <Image src={cls.image} alt={cls.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <Badge className={`${cls.categoryColor} text-white text-[9px] tracking-widest mb-1`}>{cls.category}</Badge>
                    <h3 className="font-heading text-white text-base font-bold">{cls.name}</h3>
                  </div>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full overflow-hidden">
                      <Image src={cls.trainerImage} alt={cls.trainer} width={24} height={24} className="object-cover" />
                    </div>
                    <span className="text-xs text-gray-600">{cls.trainer}</span>
                  </div>
                  <span className="text-xs text-gray-400">{cls.time}</span>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Capacity</span>
                    <span className="text-xs font-bold text-navy">{cls.totalSpots - cls.spotsLeft}/{cls.totalSpots}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${occupancy >= 100 ? "bg-red-500" : occupancy >= 80 ? "bg-accent" : "bg-green-500"}`} style={{ width: `${Math.min(occupancy, 100)}%` }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Class Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl border-0 shadow-2xl">
          <div className="p-6">
            <DialogHeader>
              <DialogTitle className="font-heading text-xl font-bold text-navy">Create New Class</DialogTitle>
              <p className="text-gray-400 text-sm">Configure session details and occupancy.</p>
            </DialogHeader>

            <div className="space-y-5 mt-6">
              {/* Class Title */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Class Title</label>
                <Input value={classTitle} onChange={(e) => setClassTitle(e.target.value)} placeholder="e.g. Morning Burn HIIT" className="h-11 bg-gray-50 border-gray-200 rounded-lg" />
              </div>

              {/* Class Type */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Class Type</label>
                <div className="flex gap-2">
                  {classTypes.map((t) => (
                    <button
                      key={t}
                      onClick={() => setClassType(t)}
                      className={`flex-1 py-2.5 rounded-lg text-xs font-medium border transition-all ${classType === t ? "bg-accent/10 border-accent text-accent" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trainer */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Select Trainer</label>
                <div className="space-y-2">
                  {trainers.slice(0, 2).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTrainer(t.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${selectedTrainer === t.id ? "border-accent bg-accent/5" : "border-gray-200 hover:border-gray-300"}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full overflow-hidden">
                          <Image src={t.image} alt={t.name} width={32} height={32} className="object-cover" />
                        </div>
                        <span className="text-sm font-medium text-navy">{t.name}</span>
                      </div>
                      {selectedTrainer === t.id && (
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Start Time</label>
                  <Input type="time" className="h-11 bg-gray-50 border-gray-200 rounded-lg" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Duration</label>
                  <select value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full h-11 bg-gray-50 border border-gray-200 rounded-lg text-sm px-3">
                    {durations.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              {/* Recurrence */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">Recurrence</label>
                <div className="flex gap-2">
                  {recurrences.map((r) => (
                    <button key={r} onClick={() => setRecurrence(r)} className={`flex-1 py-2.5 rounded-lg text-xs font-medium border transition-all ${recurrence === r ? "bg-accent/10 border-accent text-accent" : "border-gray-200 text-gray-500"}`}>{r}</button>
                  ))}
                </div>
              </div>

              {/* Capacity Slider */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase block mb-2">
                  Max Capacity: <span className="text-accent">{maxCapacity} SPOTS</span>
                </label>
                <input type="range" min="5" max="50" value={maxCapacity} onChange={(e) => setMaxCapacity(Number(e.target.value))} className="w-full accent-accent" />
              </div>
            </div>
          </div>

          <div className="flex gap-3 p-6 border-t border-gray-100 bg-gray-50">
            <Button variant="outline" className="flex-1 h-11 font-heading tracking-widest text-sm rounded-lg" onClick={() => setShowCreate(false)}>
              Cancel
            </Button>
            <Button className="flex-1 h-11 bg-accent hover:bg-accent-dark text-white font-heading tracking-widest text-sm rounded-lg shadow-lg shadow-accent/20" onClick={() => setShowCreate(false)}>
              Publish Schedule
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
