"use client";

import Image from "next/image";
import { gymConfig } from "@/config/gym";
import { Reveal } from "./ui/Reveal";

export function Transform() {
  const { transform } = gymConfig;

  return (
    <section
      id="transform"
      className="section-pad relative overflow-hidden bg-ink-soft py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,255,0,0.05),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-14 text-center">
          <p className="mb-4 font-display text-xs tracking-wideish text-lime">
            TRANSFORMATIONS
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] tracking-tighterest text-fog">
            {transform.heading.split("IS YOU.")[0]}
            <span className="text-lime">IS YOU.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-fog-muted">{transform.copy}</p>
        </Reveal>

        <Reveal className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          <figure className="relative overflow-hidden border border-line">
            <div className="relative aspect-[4/5] sm:aspect-[3/4]">
              <Image
                src={transform.beforeImage}
                alt="Training journey — before"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute left-0 top-0 bg-ink/85 px-4 py-2 font-display text-xs tracking-wideish text-fog backdrop-blur-sm">
              BEFORE
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden border border-line">
            <div className="relative aspect-[4/5] sm:aspect-[3/4]">
              <Image
                src={transform.afterImage}
                alt="Training journey — after"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute left-0 top-0 bg-lime px-4 py-2 font-display text-xs tracking-wideish text-ink">
              AFTER
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
