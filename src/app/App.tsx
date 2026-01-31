import React, { useState } from "react";
import { Layout } from "@/app/components/pawsitive/Layout";
import { AuthScreen } from "@/app/components/pawsitive/AuthScreen";
import { CitizenFlow } from "@/app/components/pawsitive/CitizenFlow";
import { NGOFlow } from "@/app/components/pawsitive/NGOFlow";
import { AnimatePresence, motion } from "motion/react";

type Role = "citizen" | "ngo" | null;

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>(null);

  const handleLogout = () => {
    setCurrentRole(null);
  };

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {!currentRole && (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col h-full"
          >
            <AuthScreen onSelectRole={setCurrentRole} />
          </motion.div>
        )}

        {currentRole === "citizen" && (
          <motion.div
            key="citizen"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col h-full"
          >
            <CitizenFlow onLogout={handleLogout} />
          </motion.div>
        )}

        {currentRole === "ngo" && (
          <motion.div
            key="ngo"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col h-full"
          >
            <NGOFlow onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
