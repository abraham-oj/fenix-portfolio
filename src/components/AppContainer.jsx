import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IntroScreen from "./IntroScreen";
import Dashboard from "./Dashboard";

export default function AppContainer() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showIntro && <IntroScreen onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {!showIntro && <Dashboard />}
    </>
  );
}
