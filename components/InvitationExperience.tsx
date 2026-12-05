"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LoadingScreen } from "@/components/sections/LoadingScreen";
import { Envelope } from "@/components/sections/Envelope";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Couple } from "@/components/sections/Couple";
import { Interlude } from "@/components/sections/Interlude";
import { Countdown } from "@/components/sections/Countdown";
import { EventDetails } from "@/components/sections/EventDetails";
import { Venue } from "@/components/sections/Venue";
import { Closing } from "@/components/sections/Closing";
import { Signature } from "@/components/sections/Signature";
import { MusicToggle, type MusicToggleHandle } from "@/components/ui/MusicToggle";

type Phase = "loading" | "gate" | "open";

export function InvitationExperience() {
  const [phase, setPhase] = useState<Phase>("loading");
  const musicRef = useRef<MusicToggleHandle>(null);

  useEffect(() => {
    document.body.classList.toggle("scroll-lock", phase !== "open");
    return () => document.body.classList.remove("scroll-lock");
  }, [phase]);

  return (
    <>
      <AnimatePresence>
        {phase === "loading" && (
          <LoadingScreen key="loading" onDone={() => setPhase("gate")} />
        )}
        {phase === "gate" && (
          <Envelope
            key="gate"
            onOpen={() => setPhase("open")}
            onGesture={() => musicRef.current?.attemptAutoplay()}
          />
        )}
      </AnimatePresence>

      {phase !== "loading" && (
        <MusicToggle ref={musicRef} src="/audio/sila.mp3" visible={phase === "open"} />
      )}

      <main>
        <Hero />
        <Intro />
        <Couple />
        <Interlude />
        <Countdown />
        <EventDetails />
        <Venue />
        <Closing />
      </main>
      <Signature />
    </>
  );
}
