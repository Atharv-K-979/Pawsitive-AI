import React, { useState } from "react";
import { Camera, AlertTriangle, X, Image as ImageIcon, Coins, Plus, Check, ShieldCheck, Clock, Heart, ChevronRight, Upload, MapPin, Scan, Smartphone, Sparkles, Circle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CitizenFlowProps {
  onLogout: () => void;
}

type Step = "dashboard" | "select-method" | "scan" | "upload" | "success" | "timeline";

export function CitizenFlow({ onLogout }: CitizenFlowProps) {
  const [step, setStep] = useState<Step>("dashboard");
  const [tokens, setTokens] = useState(30);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleCompleteSubmission = () => {
    setTokens(t => t + 10);
    setStep("success");
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full font-sans overflow-hidden">
      <AnimatePresence mode="wait">
        
        {/* DASHBOARD */}
        {step === "dashboard" && (
            <motion.div 
                key="dash"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col h-full"
            >
                {/* Header */}
                <div className="bg-white px-6 py-5 border-b border-slate-200 flex justify-between items-center sticky top-0 z-10 shrink-0">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-xl font-bold text-slate-900">Welcome Back</h1>
                            <div className="bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-100 flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">Trusted Reporter</span>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">Sangli District • Citizen ID #8821</p>
                    </div>
                    <button onClick={onLogout} className="text-xs font-medium text-slate-400 hover:text-slate-600">
                        Logout
                    </button>
                </div>

                <div className="flex-1 p-5 space-y-5 overflow-y-auto">
                    {/* Token Card */}
                    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <Coins className="w-24 h-24 text-teal-900" />
                        </div>
                        <div className="relative z-10 flex justify-between items-center">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="p-1 bg-amber-100 rounded-full">
                                        <Coins className="w-4 h-4 text-amber-600" />
                                    </div>
                                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Saving Tokens</span>
                                </div>
                                <div className="text-4xl font-bold text-slate-900 mb-1">{tokens}</div>
                                <p className="text-slate-500 text-xs">Earn tokens by responsibly reporting cases.</p>
                            </div>
                        </div>
                    </div>

                    {/* Primary Action */}
                    <button 
                        onClick={() => setStep("select-method")}
                        className="w-full bg-teal-600 text-white p-6 rounded-2xl shadow-lg shadow-teal-200 flex items-center gap-4 hover:bg-teal-700 transition-all active:scale-[0.98]"
                    >
                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
                            <Camera className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-left flex-1">
                            <h3 className="font-bold text-lg">Report an Injured Animal</h3>
                            <p className="text-teal-100 text-xs">Upload evidence for AI assessment</p>
                        </div>
                        <ChevronRight className="w-6 h-6 text-teal-200" />
                    </button>

                    {/* Community Impact Summary */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <div className="text-slate-400 mb-2">
                                <Heart className="w-5 h-5" />
                            </div>
                            <div className="text-2xl font-bold text-slate-800">12</div>
                            <div className="text-[10px] font-medium text-slate-500 leading-tight">Animals helped this week</div>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <div className="text-slate-400 mb-2">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div className="text-2xl font-bold text-slate-800">42m</div>
                            <div className="text-[10px] font-medium text-slate-500 leading-tight">Avg NGO response time</div>
                        </div>
                    </div>
                </div>
            </motion.div>
        )}

        {/* METHOD SELECTION */}
        {step === "select-method" && (
             <motion.div 
                key="select"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col h-full bg-slate-50"
            >
                <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between sticky top-0 z-20 shrink-0">
                    <button onClick={() => setStep("dashboard")} className="p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-full">
                        <X className="w-5 h-5" />
                    </button>
                    <div className="text-sm font-bold text-slate-900">New Report</div>
                    <div className="w-8" /> 
                </div>

                <div className="flex-1 p-5 flex flex-col justify-center">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Report an Injured Animal</h2>
                        <p className="text-slate-500 text-sm">Choose how you want to provide evidence</p>
                    </div>

                    <div className="space-y-4">
                        {/* Option 1: Scan Pet */}
                        <button 
                            onClick={() => setStep("scan")}
                            className="w-full bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-teal-500 hover:shadow-md transition-all group relative overflow-hidden text-left"
                        >
                            <div className="absolute top-4 right-4 bg-teal-50 text-teal-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-teal-100">
                                <Sparkles className="w-3 h-3" /> AI Assisted
                            </div>
                            <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center mb-4 group-hover:bg-teal-600 transition-colors">
                                <Scan className="w-7 h-7 text-teal-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg mb-1">Scan Pet (Live Camera)</h3>
                            <p className="text-slate-500 text-xs leading-relaxed max-w-[260px]">
                                Use your camera to scan the animal’s visible condition. AI will assist in visual triage.
                            </p>
                        </button>

                        {/* Option 2: Upload */}
                        <button 
                            onClick={() => setStep("upload")}
                            className="w-full bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-500 hover:shadow-md transition-all group relative overflow-hidden text-left"
                        >
                             <div className="absolute top-4 right-4 bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-indigo-100">
                                <Smartphone className="w-3 h-3" /> Quick Upload
                            </div>
                            <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
                                <ImageIcon className="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg mb-1">Upload from Mobile</h3>
                            <p className="text-slate-500 text-xs leading-relaxed max-w-[260px]">
                                Upload a clear photo from your phone gallery. Recommended if image already exists.
                            </p>
                        </button>
                    </div>
                </div>
            </motion.div>
        )}

        {/* SCAN FLOW (CAMERA) */}
        {step === "scan" && (
             <motion.div 
                key="scan"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full bg-black relative overflow-hidden"
            >
                {/* Camera Viewfinder Mock */}
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1548681528-6a5c45b66b42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJheSUyMGRvZyUyMHN0YW5kaW5nJTIwb24lMjBzdHJlZXQlMjBpbmRpYSUyMGRheXxlbnwxfHx8fDE3Njk4NTA1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                        className="w-full h-full object-cover opacity-80"
                    />
                    {/* Scanner Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center p-12">
                        <div className="w-full aspect-square border-2 border-white/50 rounded-3xl relative">
                            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-teal-500 -mt-0.5 -ml-0.5 rounded-tl-xl" />
                            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-teal-500 -mt-0.5 -mr-0.5 rounded-tr-xl" />
                            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-teal-500 -mb-0.5 -ml-0.5 rounded-bl-xl" />
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-teal-500 -mb-0.5 -mr-0.5 rounded-br-xl" />
                            
                            <div className="absolute inset-0 flex items-center justify-center">
                                <p className="text-white/80 text-xs font-medium bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm">
                                    Align animal in frame
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* UI Overlay */}
                <div className="relative z-10 flex-1 flex flex-col justify-between p-6 pt-12">
                     <button onClick={() => setStep("select-method")} className="self-start p-2 bg-black/40 text-white rounded-full backdrop-blur-md">
                        <X className="w-6 h-6" />
                    </button>

                    <div className="flex flex-col items-center gap-6">
                        <div className="bg-black/60 backdrop-blur-md border border-white/20 rounded-xl p-3 flex gap-3 items-center max-w-xs">
                            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                            <p className="text-[11px] text-white/90 leading-tight font-medium">
                                Maintain safe distance. Do not approach aggressive animals.
                            </p>
                        </div>

                        <div className="w-full flex justify-between items-center px-4 pb-8">
                             <div className="w-12" /> {/* Spacer */}
                             <button 
                                onClick={handleCompleteSubmission}
                                className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center relative active:scale-95 transition-transform"
                            >
                                <div className="w-16 h-16 bg-white rounded-full" />
                             </button>
                             <button className="w-12 h-12 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-md">
                                <Sparkles className="w-5 h-5" />
                             </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        )}

        {/* UPLOAD FLOW */}
        {step === "upload" && (
            <motion.div 
                key="upload"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col h-full bg-slate-50"
            >
                <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between sticky top-0 z-20 shrink-0">
                    <button onClick={() => setStep("select-method")} className="p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-full">
                        <ChevronRight className="w-5 h-5 rotate-180" />
                    </button>
                    <div className="text-sm font-bold text-slate-900">Upload Evidence</div>
                    <div className="w-8" /> 
                </div>

                <div className="flex-1 p-5 flex flex-col">
                    <p className="text-slate-600 text-sm mb-6 font-medium leading-relaxed">
                        Upload a clear image of the injured animal. Avoid close contact.
                    </p>

                    <div className="bg-slate-200 rounded-2xl border-2 border-dashed border-slate-300 shadow-inner mb-6 flex-1 flex flex-col relative overflow-hidden group">
                        {/* Blurred Background */}
                        <img 
                            src="https://images.unsplash.com/photo-1757685546158-ab6c1d01d320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVycmVkJTIwZG9nJTIwYmFja2dyb3VuZCUyMG5ldXRyYWx8ZW58MXx8fHwxNzY5ODUwMjc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                            className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm"
                        />
                        
                        <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 text-center">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-4">
                                <Upload className="w-6 h-6 text-slate-700" />
                            </div>
                            <button className="bg-white px-6 py-3 rounded-xl font-bold text-slate-800 shadow-sm border border-slate-200 active:scale-95 transition-transform">
                                Open Phone Gallery
                            </button>
                            <p className="mt-4 text-xs text-slate-500 font-medium bg-white/50 px-3 py-1 rounded-full backdrop-blur-sm">
                                JPG, PNG allowed
                            </p>
                        </div>
                    </div>

                    <button 
                        onClick={handleCompleteSubmission}
                        className="w-full py-4 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                        Submit for AI Assessment
                    </button>
                </div>
            </motion.div>
        )}

        {/* SUCCESS STATE */}
        {step === "success" && (
            <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center bg-white p-8 text-center h-full"
            >
                <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mb-6"
                >
                    <Check className="w-10 h-10 text-teal-600" />
                </motion.div>
                
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Submitted Successfully</h2>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-8 bg-slate-50 px-3 py-1 rounded-full">
                    <Clock className="w-3 h-3" />
                    Timestamp: 14:32 IST
                </div>

                <div className="w-full bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-5 rounded-2xl flex flex-col items-center justify-center border border-amber-100 mb-8 shadow-sm">
                    <div className="flex items-center gap-2 text-amber-800 font-bold text-lg mb-1">
                        <Coins className="w-6 h-6 fill-amber-500 text-amber-600" />
                        +10 Saving Tokens Earned
                    </div>
                    <div className="text-xs text-amber-700/70">Total Balance: {tokens}</div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl w-full mb-6 border border-slate-100">
                     <p className="text-sm text-slate-600 font-medium">
                        Nearby NGOs will be notified within 5–10 minutes.
                    </p>
                </div>

                <button 
                    onClick={() => setStep("timeline")}
                    className="w-full py-4 rounded-xl font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-200 transition-all active:scale-[0.98]"
                >
                    Track Case Progress
                </button>
            </motion.div>
        )}

        {/* TIMELINE STATE */}
        {step === "timeline" && (
            <motion.div 
                key="timeline"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 flex flex-col h-full bg-slate-50"
            >
                {/* Header */}
                <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center gap-3 sticky top-0 z-20 shrink-0">
                    <button onClick={() => setStep("dashboard")} className="p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-full">
                        <ChevronRight className="w-5 h-5 rotate-180" />
                    </button>
                    <div className="text-sm font-bold text-slate-900">Case Progress</div>
                </div>

                <div className="flex-1 p-6 overflow-y-auto">
                    {/* Case ID Card */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-8 flex gap-4">
                        <img 
                            src="https://images.unsplash.com/photo-1645627746253-602c2db9afe5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmp1cmVkJTIwc3RyZWV0JTIwZG9nJTIwaW5kaWElMjBkaXN0YW5jZXxlbnwxfHx8fDE3Njk4NTAyNzR8MA&ixlib=rb-4.1.0&q=80&w=400"
                            className="w-16 h-16 rounded-lg object-cover bg-slate-100"
                        />
                        <div>
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Case #8821-A</div>
                            <div className="font-bold text-slate-800 text-sm mb-1">Injured Stray Dog</div>
                            <div className="flex items-center gap-1 text-xs text-slate-500">
                                <MapPin className="w-3 h-3" /> Sangli Stand Area
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="relative space-y-8 pl-4">
                        {/* Line */}
                        <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-slate-200" />

                        {/* Stage 1 */}
                        <div className="relative flex gap-4">
                            <div className="w-6 h-6 rounded-full bg-teal-600 border-4 border-white shadow-sm shrink-0 z-10 flex items-center justify-center">
                                <Check className="w-3 h-3 text-white" />
                            </div>
                            <div className="flex-1 pt-0.5">
                                <h4 className="font-bold text-slate-900 text-sm">NGO Notified</h4>
                                <p className="text-xs text-slate-500 mt-1">AI assessment complete. Priority assigned.</p>
                                <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 bg-green-50 text-green-700 rounded text-[10px] font-bold border border-green-100">
                                    <Clock className="w-3 h-3" /> Sent: Just now
                                </div>
                            </div>
                        </div>

                        {/* Stage 2 */}
                        <div className="relative flex gap-4 opacity-100">
                             <div className="w-6 h-6 rounded-full bg-white border-2 border-teal-600 shadow-sm shrink-0 z-10 flex items-center justify-center">
                                <div className="w-2 h-2 bg-teal-600 rounded-full animate-pulse" />
                            </div>
                            <div className="flex-1 pt-0.5">
                                <h4 className="font-bold text-slate-900 text-sm">Responder Assigned</h4>
                                <p className="text-xs text-slate-500 mt-1">Nearest volunteer is being contacted.</p>
                                <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 bg-slate-100 text-slate-600 rounded text-[10px] font-bold border border-slate-200">
                                    <Clock className="w-3 h-3" /> ETA: within 1-2 hours
                                </div>
                            </div>
                        </div>

                         {/* Stage 3 */}
                         <div className="relative flex gap-4 opacity-50 grayscale">
                             <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-slate-300 shadow-sm shrink-0 z-10 flex items-center justify-center">
                                <div className="w-2 h-2 bg-slate-300 rounded-full" />
                            </div>
                            <div className="flex-1 pt-0.5">
                                <h4 className="font-bold text-slate-900 text-sm">Animal Treated</h4>
                                <p className="text-xs text-slate-500 mt-1">Confirmation photo and vet report.</p>
                            </div>
                        </div>
                    </div>

                    {/* Reward Logic */}
                    <div className="mt-12 bg-indigo-50 rounded-xl p-5 border border-indigo-100 text-center">
                        <p className="text-indigo-900 font-bold text-sm mb-1">+20 Saving Tokens</p>
                        <p className="text-indigo-700/70 text-xs">On completion of all stages</p>
                    </div>

                    <div className="mt-8 text-center pb-8">
                         <h3 className="font-serif text-lg text-slate-400 italic">"Your responsible action made real impact."</h3>
                    </div>

                </div>
            </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
