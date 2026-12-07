"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

// alwaysAnimate: keep smooth wheel scrolling even when the device asks for reduced motion
const LenisProvider = ({ alwaysAnimate = false, children }: { alwaysAnimate?: boolean; children: React.ReactNode }) => {
  return (
    <ReactLenis root options={{ lerp: 0.1, autoRaf: true, respectReducedMotion: !alwaysAnimate }}>
      {children}
    </ReactLenis>
  );
};

export default LenisProvider;
