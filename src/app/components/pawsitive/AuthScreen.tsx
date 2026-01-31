import React, { useState } from "react";
import { User, Stethoscope, ArrowRight, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

interface AuthScreenProps {
  onSelectRole: (role: "citizen" | "ngo") => void;
}

export function AuthScreen({ onSelectRole }: AuthScreenProps) {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
        
        <div className="text-center space-y-2">
          <div className="w-20 h-20 bg-teal-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-teal-200 mb-6 transform rotate-3 ring-4 ring-white">
            <HeartHandshake className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Pawsitive AI</h1>
          <p className="text-slate-500 text-sm max-w-[240px] mx-auto font-medium">
            Community-led animal welfare reporting
          </p>
        </div>

        <div className="w-full space-y-4 max-w-sm">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectRole("citizen")}
            className="w-full bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-teal-500 hover:ring-2 hover:ring-teal-500/20 transition-all group text-left relative overflow-hidden"
          >
             <div className="absolute right-0 top-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-teal-500 -rotate-45" />
             </div>
            <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 group-hover:bg-teal-600 transition-colors duration-300">
              <User className="w-6 h-6 text-teal-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800 text-lg">Citizen Login</h3>
              <p className="text-xs text-slate-500 mt-0.5">Report injured animals & earn tokens</p>
            </div>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectRole("ngo")}
            className="w-full bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-indigo-500 hover:ring-2 hover:ring-indigo-500/20 transition-all group text-left relative overflow-hidden"
          >
             <div className="absolute right-0 top-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-indigo-500 -rotate-45" />
             </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 transition-colors duration-300">
              <Stethoscope className="w-6 h-6 text-indigo-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-800 text-lg">NGO / Vet Login</h3>
              <p className="text-xs text-slate-500 mt-0.5">Respond to cases & manage triage</p>
            </div>
          </motion.button>
        </div>

        <div className="mt-8 text-center space-y-4">
             <div className="h-px w-24 bg-slate-200 mx-auto" />
             <div className="text-xs text-slate-400">
                <span>Internal Notes (NGO Only)</span>
             </div>
        </div>
      </div>
    </div>
  );
}
