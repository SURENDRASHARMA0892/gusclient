"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gymConfig } from "@/config/gym";
import { Button } from "./ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "programs", "trainers", "membership", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-ink/95 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav
        className="section-pad flex h-16 items-center justify-between lg:h-20"
        aria-label="Primary"
      >
        <a
          href="#home"
          className="font-display text-xl tracking-wideish text-fog sm:text-2xl"
          onClick={close}
        >
          {gymConfig.brand.primary}
          <span className="text-lime">{gymConfig.brand.accent}</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {gymConfig.nav.map((item) => {
            const isActive = active === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`font-display text-xs tracking-wideish transition-colors ${
                    isActive
                      ? "text-lime"
                      : "text-fog-soft/90 hover:text-lime"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Button href="#membership" className="!px-5 !py-2.5 text-xs">
            Join Now
          </Button>
        </div>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-fog lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-16 border-t border-line bg-ink lg:hidden"
          >
            <ul className="section-pad flex flex-col gap-1 py-6 pb-8">
              {gymConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={close}
                    className={`block py-3.5 font-display text-lg tracking-wideish transition-colors ${
                      active === item.href
                        ? "text-lime"
                        : "text-fog hover:text-lime"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <Button href="#membership" onClick={close} className="w-full">
                  Join Now
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
