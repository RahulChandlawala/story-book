"use client";

import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Register once, on the client. `useGSAP` scopes and reverts every tween,
// ScrollTrigger and SplitText created inside it when the component unmounts.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
}

export { gsap, MotionPathPlugin, ScrollTrigger, SplitText, useGSAP };
