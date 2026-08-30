"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";

export type MusicToggleHandle = {
  /** Attempts to start playback — call this synchronously inside a real user
   * gesture (e.g. the envelope tap) so browsers treat it as user-initiated. */
  attemptAutoplay: () => void;
};

/**
 * Fixed corner control, always clear of content — deliberately not a floating
 * button that drifts over text (see PLANNING.md §1: the inspiration-site audit
 * flagged exactly that as a real problem). Off by default; never forced.
 *
 * Mounted from the moment the envelope gate appears (not just once the story is
 * open) so the ref exists in time for the envelope-tap gesture to try autoplay —
 * `visible` only controls whether the button itself is shown/interactive.
 */
export const MusicToggle = forwardRef<MusicToggleHandle, { src: string; visible: boolean }>(
  function MusicToggle({ src, visible }, ref) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);

    useImperativeHandle(ref, () => ({
      attemptAutoplay: () => {
        const audio = audioRef.current;
        if (!audio) return;
        audio
          .play()
          .then(() => setPlaying(true))
          .catch(() => {
            // Autoplay blocked — leave paused, toggle stays available.
          });
      },
    }));

    const toggle = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        audio
          .play()
          .then(() => setPlaying(true))
          .catch(() => {});
      }
    };

    return (
      <>
        <audio ref={audioRef} src={src} loop preload="none" />
        <button
          type="button"
          onClick={toggle}
          tabIndex={visible ? 0 : -1}
          aria-hidden={!visible}
          aria-label={playing ? "Pause background music" : "Play background music"}
          aria-pressed={playing}
          className={`fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-ivory/90 text-ink shadow-[0_1px_8px_rgba(34,40,43,0.12)] backdrop-blur-sm transition-[opacity,transform] duration-300 active:scale-95 ${
            visible ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {playing ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <rect x="3" y="2" width="3" height="12" fill="currentColor" />
              <rect x="10" y="2" width="3" height="12" fill="currentColor" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M4 2.5v11l9-5.5-9-5.5z" fill="currentColor" />
            </svg>
          )}
        </button>
      </>
    );
  }
);
