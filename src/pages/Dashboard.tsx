"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Calendar as CalendarIcon, 
  Settings, 
  LogOut,
  CheckCircle2,
  Clock,
  MoreVertical,
  Search,   // ← added
  Bell      // ← added
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import ClinicLogo from '@/components/ui/ClinicLogo';

const Dashboard = () => {
  const appointments = [
    { id: 1, patient: "Sarah Johnson", service: "Teeth Whitening", date: "Oct 24, 2023", time: "10:00 AM", status: "Confirmed" },
    { id: 2, patient: "Michael Chen", service: "Dental Implants", date: "Oct 24, 2023", time: "11:30 AM", status: "Pending" },
    { id: 3, patient: "Emma Williams", service: "General Checkup", date: "Oct 25, 2023", time: "09:00 AM", status: "Confirmed" },
    { id: 4, patient: "David Miller", service: "Emergency Care", date: "Oct 25, 2023", time: "02:00 PM", status: "Cancelled" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white hidden lg:flex flex-col p-6">
        <div className="flex items-center gap-3 mb-12">
          <ClinicLogo />
          <span className="font-bold text-xl text-white">Senako Admin</span>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { icon: LayoutDashboard, label: "Overview", active: true },
            { icon: CalendarIcon, label: "Appointments", active: false },
            { icon: Users, label: "Patients", active: false },
            { icon: Settings, label: "Settings", active: false },
          ].map((item, i) => (
            <button 
              key={i} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${item.active ? 'bg-teal-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 transition-colors mt-auto">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </aside>

      {/* Main Content (unchanged) */}
      <main className="flex-1 p-8">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Welcome back, Dr. Elena</h1>
            <p className="text-slate-500">Here's what's happening at the clinic today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input className="pl-10 w-64 bg-white border-slate-200 rounded-xl" placeholder="Search patients..." />
            </div>
            <Button variant="outline" size="icon" className="rounded-xl relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </Button>
            <div className="w-10 h-10 rounded-full bg-teal-100 border-2 border-white shadow-sm overflow-hidden">
              <img src="https://i.pravatar.cc/150?u=elena" alt="Admin" />
            </div>
          </div>
        </header>

        {/* Stats Grid (unchanged) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Total Appointments", value: "128", icon: CalendarIcon, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "New Patients", value: "24", icon: Users, color: "text-teal-600", bg: "bg-teal-50" },
            { label: "Pending Requests", value: "12", icon: Clock, color: "text-orange-600", bg: "bg-orange-50" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
            >
              <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon size={24} />
              </div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Appointments Table (unchanged) */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Recent Appointments</h3>
            <Button variant="ghost" className="text-teal-600 font-bold">View All</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-bold">Patient</th>
                  <th className="px-6 py-4 font-bold">Service</th>
                  <th className="px-6 py-4 font-bold">Date & Time</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                          {apt.patient.charAt(0)}
                        </div>
                        <span className="font-bold text-slate-900">{apt.patient}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{apt.service}</td>
                    <td className="px-6 py-4">
                      <p className="text-slate-900 font-medium">{apt.date}</p>
                      <p className="text-slate-500 text-xs">{apt.time}</p>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={
                        apt.status === 'Confirmed' ? 'bg-green-50 text-green-600 border-green-100' :
                        apt.status === 'Pending' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                        'bg-red-50 text-red-600 border-red-100'
                      }>
                        {apt.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-900">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;