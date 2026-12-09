"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { gymConfig } from "@/config/gym";
import { Button } from "./ui/Button";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-28 pt-28 sm:items-center sm:pb-0 sm:pt-0"
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={reduce ? undefined : { scale: [1, 1.06] }}
        transition={
          reduce
            ? undefined
            : {
                duration: 22,
                ease: "linear",
                repeat: Infinity,
                repeatType: "reverse",
              }
        }
      >
        <Image
          src={gymConfig.heroImage}
          alt={`Athlete training at ${gymConfig.name}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink-deep/55" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(198,255,0,0.08),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-20" />

      <div className="section-pad relative z-10 w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-5 font-display text-xs tracking-wideish text-lime sm:text-sm"
        >
          {gymConfig.name}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.85rem,9.5vw,6.75rem)] leading-[0.9] tracking-tighterest text-fog"
        >
          BUILT DIFFERENT.
          <br />
          <span className="text-lime">TRAIN DIFFERENT.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38 }}
          className="mt-6 max-w-lg text-base leading-relaxed text-fog-soft/90 sm:text-lg"
        >
          {gymConfig.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.52 }}
          className="mt-10 flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:flex-row"
        >
          <Button href="#membership" className="w-full sm:w-auto">
            Start Your Journey
          </Button>
          <Button href="#programs" variant="outline" className="w-full sm:w-auto">
            Explore Programs
          </Button>
        </motion.div>
      </div>

      <motion.a
        href="#stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.6 }}
        className="absolute bottom-20 left-1/2 z-10 flex min-h-11 -translate-x-1/2 flex-col items-center justify-center gap-1 px-4 text-fog-muted transition-colors hover:text-lime sm:bottom-8"
        aria-label="Scroll to content"
      >
        <span className="font-display text-[10px] tracking-wideish">SCROLL</span>
        <motion.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={
            reduce
              ? undefined
              : { repeat: Infinity, duration: 1.6, ease: "easeInOut" }
          }
        >
          <ChevronDown size={20} aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
