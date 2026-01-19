import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";

type View = 'home' | 'playground';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');

  return (
    <div className="min-h-screen bg-background text-foreground relative font-sans selection:bg-primary/10 selection:text-primary overflow-hidden">
      <Navigation currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="max-w-5xl mx-auto px-6 sm:px-8 pt-12 md:pt-20 min-h-[calc(100vh-80px)]">
        <AnimatePresence mode="wait">
          {currentView === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Hero onNavigate={() => setCurrentView('playground')} />
            </motion.div>
          ) : (
            <motion.div
              key="playground"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="h-full"
            >
              <Projects />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}