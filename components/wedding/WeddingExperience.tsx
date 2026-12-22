"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CalendarDays, Heart, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { wedding } from "@/config/wedding";
import { Countdown } from "./Countdown";
import { ScratchDate } from "./ScratchDate";

type Stage =
  | "CLOSED_ENVELOPE"
  | "OPENING_ENVELOPE"
  | "COUPLE_NAMES"
  | "SCRATCH_REVEAL"
  | "WEDDING_DETAILS"
  | "CLOSING";

export function WeddingExperience() {
  const [stage, setStage] = useState<Stage>("CLOSED_ENVELOPE");
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  async function revealVideo() {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setAutoplayBlocked(false);
    } catch {
      setAutoplayBlocked(true);
    }
  }

  function openEnvelope() {
    if (stage !== "CLOSED_ENVELOPE") return;
    setStage("OPENING_ENVELOPE");
    void revealVideo();
  }

  useEffect(() => {
    if (stage !== "OPENING_ENVELOPE") return;
    const timer = window.setTimeout(() => setStage("COUPLE_NAMES"), 1500);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const videoVisible = stage !== "CLOSED_ENVELOPE";

  return (
    <main className="grid min-h-[100dvh] place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_20%,#604078_0%,#39264D_62%,#26183A_100%)]">
      <div className="relative h-[100dvh] w-full overflow-hidden bg-deep-purple lg:h-[100dvh] lg:w-[min(56.25dvh,52vw)] lg:border-x lg:border-light-lavender/20 lg:shadow-[0_0_100px_rgba(57,38,77,.7)]">
        <video
          ref={videoRef}
          src="/wvideos/wedding-invitation.mp4"
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ${
            videoVisible ? "opacity-100" : "opacity-0"
          }`}
          onCanPlay={(event) => {
            if (stage !== "CLOSED_ENVELOPE") {
              void event.currentTarget.play().catch(() => setAutoplayBlocked(true));
            }
          }}
        />

        {videoVisible && (
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(57,38,77,.12)_0%,rgba(57,38,77,.08)_45%,rgba(57,38,77,.78)_100%)]" />
        )}

        {autoplayBlocked && videoVisible && (
          <button
            type="button"
            onClick={() => void revealVideo()}
            className="absolute right-4 top-4 z-50 border border-white/50 bg-deep-purple/70 px-3 py-2 text-[8px] uppercase tracking-[0.22em] text-white backdrop-blur-md"
          >
            Play video
          </button>
        )}

        {stage === "CLOSED_ENVELOPE" && (
          <ClosedEnvelope onOpen={openEnvelope} />
        )}

        {stage === "OPENING_ENVELOPE" && <EnvelopeOpening />}

        <AnimatePresence mode="wait">
          {stage === "COUPLE_NAMES" && (
            <CoupleNames key="couple" onContinue={() => setStage("SCRATCH_REVEAL")} />
          )}
          {stage === "SCRATCH_REVEAL" && (
            <ScratchReveal
              key="scratch"
              onContinue={() => setStage("WEDDING_DETAILS")}
            />
          )}
          {stage === "WEDDING_DETAILS" && (
            <WeddingDetails key="details" onContinue={() => setStage("CLOSING")} />
          )}
          {stage === "CLOSING" && <Closing key="closing" />}
        </AnimatePresence>
      </div>
    </main>
  );
}

function ClosedEnvelope({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-30 grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#F1ECF7_0%,#E5DDF0_48%,#B9A6D3_100%)] px-7"
    >
      <motion.div
        initial={{ y: 24, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-sm"
      >
        <div className="absolute -left-8 top-6 h-28 w-28 rounded-full border border-royal-purple/15" />
        <div className="absolute -right-10 bottom-12 h-36 w-36 rounded-full border border-royal-purple/15" />
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open wedding invitation"
          className="group relative block aspect-[4/5] w-full border border-white/80 bg-lavender-mist text-deep-purple shadow-[0_28px_80px_rgba(57,38,77,.32)]"
        >
          <div className="absolute inset-3 border border-royal-purple/25" />
          <div className="absolute inset-x-0 top-0 h-[48%] origin-top bg-light-lavender [clip-path:polygon(0_0,50%_58%,100%_0)] shadow-sm" />
          <div className="absolute inset-x-0 bottom-0 h-[58%] bg-lavender-mist [clip-path:polygon(0_100%,50%_22%,100%_100%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-royal-purple/20" />
          <div className="absolute inset-x-0 bottom-0 top-[42%] bg-lavender-mist [clip-path:polygon(0_0,50%_34%,100%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 z-10 grid content-center justify-items-center px-8 text-center">
            <p className="text-[8px] uppercase tracking-[0.38em] text-royal-purple">You are invited</p>
            <p className="mt-4 font-serif text-5xl leading-[0.82]">
              {wedding.couple.partnerOne}
              <span className="my-2 block text-2xl italic text-lavender">&amp;</span>
              {wedding.couple.partnerTwo}
            </p>
            <div className="mt-7 grid h-14 w-14 place-items-center rounded-full border border-royal-purple/30 bg-soft-lavender text-[9px] uppercase tracking-[0.12em] shadow-[0_8px_24px_rgba(57,38,77,.18)] transition-transform group-hover:scale-105">
              Open
            </div>
          </div>
        </button>
        <p className="mt-5 text-center text-[8px] uppercase tracking-[0.32em] text-royal-purple/70">Tap the letter</p>
      </motion.div>
    </motion.section>
  );
}

function EnvelopeOpening() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-40 bg-lavender-mist"
    >
      <motion.div
        initial={{ scale: 1, y: 0, opacity: 1 }}
        animate={{ scale: 1.65, y: "-20%", opacity: 0 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 aspect-[4/5] w-[78%] -translate-x-1/2 -translate-y-1/2 bg-lavender-mist shadow-[0_30px_90px_rgba(57,38,77,.4)]"
      >
        <div className="absolute inset-3 border border-royal-purple/25" />
        <div className="absolute inset-x-0 top-0 h-[48%] origin-top bg-light-lavender [clip-path:polygon(0_0,50%_58%,100%_0)]" />
        <div className="absolute inset-0" />
      </motion.div>
    </motion.div>
  );
}

function Foreground({
  children,
  align = "center",
}: {
  children: ReactNode;
  align?: "center" | "bottom";
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-0 z-20 flex px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-10 ${
        align === "bottom" ? "items-end" : "items-center"
      }`}
    >
      <div className="w-full">{children}</div>
    </motion.section>
  );
}

function CoupleNames({ onContinue }: { onContinue: () => void }) {
  return (
    <Foreground>
      <div className="text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="text-[8px] uppercase tracking-[0.38em] text-light-lavender"
        >
          Together with our families
        </motion.p>
        <h1 className="mt-5 font-serif text-[clamp(4rem,18vw,6.5rem)] leading-[0.72] text-white drop-shadow-[0_4px_24px_rgba(57,38,77,.7)]">
          {wedding.couple.partnerOne}
          <span className="my-3 block font-serif text-3xl italic text-soft-lavender">&amp;</span>
          {wedding.couple.partnerTwo}
        </h1>
        <p className="mx-auto mt-7 max-w-xs text-xs leading-6 text-white/90">
          {wedding.welcomeMessage}
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="mt-8 inline-flex min-h-12 items-center gap-3 border border-white/60 bg-deep-purple/35 px-6 py-3 text-[9px] uppercase tracking-[0.26em] text-white backdrop-blur-md"
        >
          Discover our date <ArrowRight size={14} />
        </button>
      </div>
    </Foreground>
  );
}

function ScratchReveal({ onContinue }: { onContinue: () => void }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <Foreground>
      <div className="mx-auto max-w-md text-center">
        <p className="text-[8px] uppercase tracking-[0.34em] text-light-lavender">A date to remember</p>
        <h2 className="mt-3 font-serif text-5xl text-white">Scratch to reveal</h2>
        <div className="mt-7">
          <ScratchDate
            date="14 February 2027"
            onRevealed={() => setRevealed(true)}
          />
        </div>
        <p className="mt-4 text-[9px] uppercase tracking-[0.22em] text-white/75">
          {revealed ? "A beautiful moment awaits" : "Touch and sweep across the lavender"}
        </p>
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5"
            >
              <Countdown target={wedding.weddingDateIso} />
              <button
                type="button"
                onClick={onContinue}
                className="mt-5 min-h-12 border border-white/60 bg-deep-purple/50 px-6 text-[9px] uppercase tracking-[0.24em] text-white backdrop-blur-md"
              >
                Wedding details
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Foreground>
  );
}

function WeddingDetails({ onContinue }: { onContinue: () => void }) {
  const [rsvpSent, setRsvpSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (event.currentTarget.checkValidity()) setRsvpSent(true);
  }

  return (
    <Foreground align="bottom">
      <div className="max-h-[82dvh] overflow-y-auto border border-white/35 bg-deep-purple/78 px-5 py-6 text-white shadow-[0_20px_70px_rgba(57,38,77,.5)] backdrop-blur-xl">
        <div className="text-center">
          <CalendarDays className="mx-auto text-soft-lavender" size={20} />
          <p className="mt-3 text-[8px] uppercase tracking-[0.32em] text-light-lavender">Wedding details</p>
          <h2 className="mt-2 font-serif text-4xl">{wedding.venue.name}</h2>
          <p className="mt-2 text-xs text-white/75">{wedding.venue.address}</p>
        </div>

        <div className="mt-5 space-y-2 border-y border-white/15 py-4">
          {wedding.events.map((event) => (
            <div key={event.name} className="grid grid-cols-[1fr_auto] gap-3 text-xs">
              <span>{event.name}</span>
              <span className="text-right text-light-lavender">{event.time}</span>
            </div>
          ))}
        </div>

        <a
          href={wedding.venue.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex min-h-11 items-center justify-center gap-2 border border-white/35 text-[8px] uppercase tracking-[0.22em]"
        >
          <MapPin size={13} /> Directions
        </a>

        {rsvpSent ? (
          <p className="mt-5 text-center font-serif text-2xl">Thank you for your response.</p>
        ) : (
          <form onSubmit={submit} className="mt-5 grid grid-cols-[1fr_auto] gap-2">
            <input
              required
              name="name"
              aria-label="Your name"
              placeholder="Your name"
              className="min-h-11 min-w-0 border border-white/35 bg-white/10 px-3 text-sm"
            />
            <button type="submit" className="min-h-11 bg-light-lavender px-4 text-[8px] uppercase tracking-[0.18em] text-deep-purple">
              RSVP
            </button>
          </form>
        )}

        <button
          type="button"
          onClick={onContinue}
          className="mx-auto mt-5 flex min-h-11 items-center gap-2 text-[8px] uppercase tracking-[0.24em]"
        >
          Final message <ArrowRight size={13} />
        </button>
      </div>
    </Foreground>
  );
}

function Closing() {
  return (
    <Foreground>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <Heart className="mx-auto text-soft-lavender" size={22} fill="currentColor" />
        <p className="mt-5 text-[8px] uppercase tracking-[0.36em] text-light-lavender">With love and gratitude</p>
        <h2 className="mt-4 font-serif text-6xl text-white">Thank you</h2>
        <p className="mx-auto mt-5 max-w-xs text-xs leading-6 text-white/85">
          Your presence will make our celebration complete.
        </p>
      </motion.div>
    </Foreground>
  );
}
