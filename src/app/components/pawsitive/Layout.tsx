import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center font-sans text-slate-900">
      {/* Mobile Device Simulation Container */}
      <div className="w-full max-w-md h-[100dvh] bg-white shadow-2xl overflow-hidden relative flex flex-col">
        {children}
      </div>
    </div>
  );
}
