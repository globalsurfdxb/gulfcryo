"use client";

import { useEffect } from "react";
import { HERO_READY_EVENT } from "./events";

// marks the hero as hydrated (flag for late listeners, event for early ones)
const HeroReady = () => {
  useEffect(() => {
    document.documentElement.dataset.heroReady = "";
    window.dispatchEvent(new Event(HERO_READY_EVENT));
    return () => {
      delete document.documentElement.dataset.heroReady;
    };
  }, []);
  return null;
};

export default HeroReady;
