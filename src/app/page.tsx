"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Wrench, DollarSign, Bell } from "lucide-react";
import MapView from "./components/MapView";
import MaintenanceView from "./components/MaintenanceView";
import ExpensesView from "./components/ExpensesView";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentView, setCurrentView] = useState<"map" | "maintenance" | "expenses">("map");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 flex items-center justify-center overflow-hidden">
        <AnimatePresence>
          <motion.div
            className="relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Animação do pneu passando */}
            <motion.div
              className="relative w-64 h-64"
              initial={{ x: -300, rotate: 0 }}
              animate={{ x: 300, rotate: 720 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            >
              <div className="w-64 h-64 rounded-full border-8 border-orange-500 relative">
                <div className="absolute inset-4 rounded-full border-4 border-orange-400" />
                <div className="absolute inset-8 rounded-full bg-slate-800" />
                {/* Raios da roda */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-1 h-24 bg-orange-500 origin-top"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${i * 45}deg)`,
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Marcas do pneu no chão */}
            <motion.div
              className="absolute top-32 left-0 right-0 h-2 bg-orange-500/30"
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1, opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeOut" }}
            />

            {/* Logo e texto */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2, duration: 0.8 }}
            >
              <h1 className="text-6xl font-bold text-white mb-2">RideSafe</h1>
              <p className="text-2xl text-orange-400 font-semibold">Florida</p>
              <p className="text-sm text-slate-400 mt-4">De motociclista para motociclista</p>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Conteúdo Principal - SEM HEADER */}
      <main className="pb-20">
        {currentView === "map" && <MapView />}
        {currentView === "maintenance" && <MaintenanceView />}
        {currentView === "expenses" && <ExpensesView />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-sm border-t border-orange-500/20 px-4 py-3">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button
            onClick={() => setCurrentView("map")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              currentView === "map"
                ? "bg-orange-500/20 text-orange-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <MapPin className="w-6 h-6" />
            <span className="text-xs font-medium">Mapa</span>
          </button>
          <button
            onClick={() => setCurrentView("maintenance")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              currentView === "maintenance"
                ? "bg-orange-500/20 text-orange-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Wrench className="w-6 h-6" />
            <span className="text-xs font-medium">Manutenção</span>
          </button>
          <button
            onClick={() => setCurrentView("expenses")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              currentView === "expenses"
                ? "bg-orange-500/20 text-orange-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <DollarSign className="w-6 h-6" />
            <span className="text-xs font-medium">Despesas</span>
          </button>
          <button className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-slate-400 hover:text-white transition-all relative">
            <Bell className="w-6 h-6" />
            <span className="text-xs font-medium">Alertas</span>
            <span className="absolute top-1 right-2 w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
          </button>
        </div>
      </nav>
    </div>
  );
}
