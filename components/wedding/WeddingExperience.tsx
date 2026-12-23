"use client";

import { motion } from "motion/react";
import { CalendarDays, Heart, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import { wedding } from "@/config/wedding";
import { Countdown } from "./Countdown";
import { ScratchDate } from "./ScratchDate";

type EntryStage = "CLOSED_ENVELOPE" | "OPENING_ENVELOPE" | "SCROLL_EXPERIENCE";

export function WeddingExperience() {
  const [entryStage, setEntryStage] = useState<EntryStage>("CLOSED_ENVELOPE");
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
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
    if (entryStage !== "CLOSED_ENVELOPE") return;
    setEntryStage("OPENING_ENVELOPE");
    void revealVideo();
  }

  useEffect(() => {
    if (entryStage !== "OPENING_ENVELOPE") return;
    const timer = window.setTimeout(() => setEntryStage("SCROLL_EXPERIENCE"), 1500);
    return () => window.clearTimeout(timer);
  }, [entryStage]);

  const videoVisible = entryStage !== "CLOSED_ENVELOPE";

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_50%_20%,#604078_0%,#39264D_62%,#26183A_100%)]">
      <div className="fixed inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 overflow-hidden bg-deep-purple lg:w-[min(56.25dvh,52vw)]">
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
            if (entryStage !== "CLOSED_ENVELOPE") {
              void event.currentTarget.play().catch(() => setAutoplayBlocked(true));
            }
          }}
        />
        {videoVisible && (
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(57,38,77,.12)_0%,rgba(57,38,77,.08)_45%,rgba(57,38,77,.78)_100%)]" />
        )}
      </div>

      {autoplayBlocked && videoVisible && (
        <button
          type="button"
          onClick={() => void revealVideo()}
          className="fixed right-4 top-4 z-[70] border border-white/50 bg-deep-purple/70 px-3 py-2 text-[8px] uppercase tracking-[0.22em] text-white backdrop-blur-md"
        >
          Play video
        </button>
      )}

      {entryStage === "CLOSED_ENVELOPE" && <ClosedEnvelope onOpen={openEnvelope} />}
      {entryStage === "OPENING_ENVELOPE" && <EnvelopeOpening />}

      {entryStage === "SCROLL_EXPERIENCE" && (
        <ScrollExperience onCelebrate={() => setCelebrating(true)} />
      )}
      {celebrating && (
        <CelebrationConfetti onComplete={() => setCelebrating(false)} />
      )}
    </main>
  );
}

function ClosedEnvelope({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 grid min-h-[100dvh] place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#F1ECF7_0%,#E5DDF0_48%,#B9A6D3_100%)] px-7"
    >
      <motion.div
        initial={{ y: 24, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-sm"
      >
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open wedding invitation"
          className="group relative block aspect-[4/5] w-full border border-white/80 bg-lavender-mist text-deep-purple shadow-[0_28px_80px_rgba(57,38,77,.32)]"
        >
          <div className="absolute inset-3 border border-royal-purple/25" />
          <div className="absolute inset-x-0 top-0 h-[48%] origin-top bg-light-lavender [clip-path:polygon(0_0,50%_58%,100%_0)]" />
          <div className="absolute inset-x-0 bottom-0 top-[42%] bg-lavender-mist [clip-path:polygon(0_0,50%_34%,100%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 z-10 grid content-center justify-items-center px-8 text-center">
            <p className="text-[8px] uppercase tracking-[0.38em] text-royal-purple">You are invited</p>
            <p className="mt-4 font-serif text-5xl leading-[0.82]">
              {wedding.couple.partnerOne}
              <span className="my-2 block text-2xl italic text-lavender">&amp;</span>
              {wedding.couple.partnerTwo}
            </p>
            <div className="mt-7 grid h-14 w-14 place-items-center rounded-full border border-royal-purple/30 bg-soft-lavender text-[9px] uppercase tracking-[0.12em]">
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
      className="fixed inset-0 z-50 bg-lavender-mist"
    >
      <motion.div
        initial={{ scale: 1, y: 0, opacity: 1 }}
        animate={{ scale: 1.65, y: "-20%", opacity: 0 }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 aspect-[4/5] w-[78%] max-w-sm -translate-x-1/2 -translate-y-1/2 bg-lavender-mist shadow-[0_30px_90px_rgba(57,38,77,.4)]"
      >
        <div className="absolute inset-3 border border-royal-purple/25" />
        <div className="absolute inset-x-0 top-0 h-[48%] origin-top bg-light-lavender [clip-path:polygon(0_0,50%_58%,100%_0)]" />
      </motion.div>
    </motion.div>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.28 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScrollExperience({ onCelebrate }: { onCelebrate: () => void }) {
  return (
    <div className="relative z-10 mx-auto w-full overflow-x-hidden lg:w-[min(56.25dvh,52vw)]">
      <section className="grid min-h-[62dvh] place-items-end px-6 pb-8 text-center sm:pb-10">
        <Reveal>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.55 }}
            className="text-[8px] uppercase tracking-[0.38em] text-light-lavender"
          >
            Together with our families
          </motion.p>
          <h1 className="mt-5 font-serif text-[clamp(4rem,18vw,6.5rem)] leading-[0.72] text-white drop-shadow-[0_4px_24px_rgba(57,38,77,.7)]">
            {wedding.couple.partnerOne}
            <span className="my-3 block font-serif text-3xl italic text-soft-lavender">&amp;</span>
            {wedding.couple.partnerTwo}
          </h1>
          <p className="mx-auto mt-7 max-w-xs text-xs leading-6 text-white/90">{wedding.welcomeMessage}</p>
        </Reveal>
      </section>

      <section className="grid min-h-[58dvh] place-items-start px-5 py-6 text-center sm:py-8">
        <Reveal className="w-full">
          <p className="text-[8px] uppercase tracking-[0.34em] text-light-lavender">A date to remember</p>
          <h2 className="mt-3 font-serif text-5xl text-white">Scratch to reveal</h2>
          <div className="mx-auto mt-5 max-w-md">
            <ScratchDate date="14 February 2027" onRevealed={onCelebrate} />
          </div>
          <p className="mt-4 text-[9px] uppercase tracking-[0.22em] text-white/75">Touch and sweep across the lavender</p>
        </Reveal>
      </section>

      <section className="grid min-h-[100dvh] place-items-center px-5 text-center">
        <Reveal className="w-full">
          <p className="text-[8px] uppercase tracking-[0.34em] text-light-lavender">Counting the moments</p>
          <h2 className="mt-3 font-serif text-5xl text-white">Until we celebrate</h2>
          <div className="mx-auto mt-8 max-w-md">
            <Countdown target={wedding.weddingDateIso} />
          </div>
        </Reveal>
      </section>

      <VenueDetails />

      <Welcome />

      <Closing />
    </div>
  );
}

function Welcome() {
  return (
    <section className="grid min-h-[85dvh] place-items-center px-6 py-14 text-center">
      <Reveal className="relative w-full max-w-md border border-white/25 bg-deep-purple/55 px-7 py-12 backdrop-blur-md">
        <div aria-hidden="true" className="absolute left-5 top-5 h-14 w-14 rounded-full border border-light-lavender/25" />
        <div aria-hidden="true" className="absolute bottom-5 right-5 h-10 w-10 rotate-45 border border-soft-lavender/25" />
        <Heart className="mx-auto text-soft-lavender" size={20} fill="currentColor" />
        <p className="mt-5 text-[8px] uppercase tracking-[0.34em] text-light-lavender">An invitation for you</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">
          Your Presence Would Make Our Celebration Complete
        </h2>
        <p className="mx-auto mt-6 max-w-sm text-xs leading-6 text-white/85">
          We warmly invite you to join us as we celebrate the beginning of our new journey together. Your presence,
          blessings, and good wishes will make our special day even more memorable.
        </p>
        <p className="mt-7 font-serif text-xl italic text-light-lavender">We can&apos;t wait to celebrate with you!</p>
      </Reveal>
    </section>
  );
}

function CelebrationConfetti({ onComplete }: { onComplete: () => void }) {
  const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [particles] = useState(() =>
    Array.from({ length: 64 }, (_, index) => ({
      id: index,
      left: (index * 37 + 11) % 100,
      delay: (index % 12) * 0.08,
      duration: 3.2 + (index % 7) * 0.18,
      drift: (index % 2 === 0 ? 1 : -1) * (18 + (index % 5) * 7),
      rotate: 180 + (index * 43) % 540,
      color: ["#9276B5", "#604078", "#FFFFFF", "#D7C1A1"][index % 4],
    })),
  );

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }
    const timer = window.setTimeout(onComplete, 4300);
    return () => window.clearTimeout(timer);
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="celebration-confetti absolute top-[-14px] h-2 w-1.5 rounded-[1px]"
          style={{
            left: `${particle.left}%`,
            backgroundColor: particle.color,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            "--confetti-drift": `${particle.drift}px`,
            "--confetti-rotate": `${particle.rotate}deg`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

function VenueDetails() {
  const [rsvpSent, setRsvpSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (event.currentTarget.checkValidity()) setRsvpSent(true);
  }

  return (
    <section className="grid min-h-[100dvh] place-items-center px-5 py-14">
      <Reveal className="w-full max-w-md border border-white/35 bg-deep-purple/78 px-5 py-6 text-white shadow-[0_20px_70px_rgba(57,38,77,.5)] backdrop-blur-xl">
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
      </Reveal>
    </section>
  );
}

function Closing() {
  return (
    <section className="grid min-h-[100dvh] place-items-center px-6 text-center">
      <Reveal>
        <Heart className="mx-auto text-soft-lavender" size={22} fill="currentColor" />
        <p className="mt-5 text-[8px] uppercase tracking-[0.36em] text-light-lavender">With love and gratitude</p>
        <h2 className="mt-4 font-serif text-6xl text-white">Thank you</h2>
        <p className="mx-auto mt-5 max-w-xs text-xs leading-6 text-white/85">
          Your presence will make our celebration complete.
        </p>
      </Reveal>
    </section>
  );
}
