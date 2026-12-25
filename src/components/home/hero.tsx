"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  CalendarCheck2,
  HeartPulse,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MEDICAL_DEPARTMENTS,
  buildSpecialistSearchHref,
} from "@/lib/specialist-search";

const EASE_SETTLE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [specialty, setSpecialty] = useState("all");
  const [city, setCity] = useState("");

  const entrance = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: EASE_SETTLE },
  });

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(
      buildSpecialistSearchHref({
        specialty,
        location: city,
      })
    );
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-border/70 bg-transparent">
      <div
        className="bg-ledger-grid mask-fade-bottom pointer-events-none absolute inset-0 -z-20 opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -left-24 -z-10 size-[28rem] rounded-full bg-brand-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 right-[-8rem] -z-10 size-[26rem] rounded-full bg-clay-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pt-24 lg:pb-24">
        <div className="max-w-2xl">
          <motion.div
            {...entrance(0)}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-background/70 px-3.5 py-1.5 text-xs font-medium text-brand-800 shadow-[0_1px_2px_oklch(0.2_0.02_165/0.04)] backdrop-blur-sm"
          >
            <span className="size-1.5 rounded-full bg-clay-500" aria-hidden="true" />
            Trusted care, made simple
          </motion.div>

          <motion.h1
            {...entrance(0.04)}
            className="mt-6 font-display text-5xl font-medium tracking-tight text-balance text-foreground sm:text-6xl lg:text-[4.5rem] lg:leading-[0.98]"
          >
            Find the right care,{" "}
            <span className="text-brand-700">without the runaround.</span>
          </motion.h1>

          <motion.p
            {...entrance(0.1)}
            className="mt-6 max-w-xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8"
          >
            Search verified specialists by specialty and city, compare real
            profiles, and keep the next care step in one clear place.
          </motion.p>

          <motion.form
            {...entrance(0.16)}
            onSubmit={handleSearch}
            noValidate
            className="mt-8 rounded-panel border border-border/70 bg-card/85 p-4 shadow-lift backdrop-blur-md sm:p-5"
          >
            <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
              <div className="grid gap-2">
                <Label htmlFor="hero-specialty" className="text-foreground/90">Specialty</Label>
                <Select value={specialty} onValueChange={setSpecialty}>
                  <SelectTrigger id="hero-specialty" className="w-full bg-background/70">
                    <SelectValue placeholder="All specialties" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All specialties</SelectItem>
                    {MEDICAL_DEPARTMENTS.map((department) => (
                      <SelectItem
                        key={department.slug}
                        value={department.name}
                      >
                        {department.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="hero-city" className="text-foreground/90">City</Label>
                <Input
                  id="hero-city"
                  name="location"
                  placeholder="e.g. Toronto"
                  autoComplete="address-level2"
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  className="bg-background/70"
                />
              </div>

              <Button type="submit" size="lg" className="w-full md:w-auto">
                <Search className="size-4" aria-hidden="true" />
                Search specialists
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border/70 pt-4 text-xs">
              <span className="text-muted-foreground">Popular:</span>
              {MEDICAL_DEPARTMENTS.slice(0, 4).map((department) => (
                <Link
                  key={department.slug}
                  href={buildSpecialistSearchHref({
                    specialty: department.name,
                  })}
                  className="inline-flex min-h-9 items-center rounded-full bg-brand-50/70 px-2.5 font-medium text-brand-800 outline-none transition-colors hover:bg-brand-100 hover:text-brand-900 focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {department.name}
                </Link>
              ))}
            </div>

            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Search opens the verified specialist directory with your filters
              applied.
            </p>
          </motion.form>

          <motion.div
            {...entrance(0.24)}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-2">
              <BadgeCheck className="size-4 text-brand-600" aria-hidden="true" />
              Verified specialists
            </span>
            <span className="inline-flex items-center gap-2">
              <CalendarCheck2 className="size-4 text-brand-600" aria-hidden="true" />
              Easy scheduling
            </span>
            <span className="inline-flex items-center gap-2">
              <HeartPulse className="size-4 text-brand-600" aria-hidden="true" />
              Care in one place
            </span>
          </motion.div>
        </div>

        <motion.aside
          aria-label="WeCare specialist search overview"
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.99 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE_SETTLE }}
          className="w-full lg:justify-self-end"
        >
          <div className="relative overflow-hidden rounded-stage border border-brand-800/80 bg-gradient-to-b from-emerald-800 to-emerald-900 p-6 text-brand-50 shadow-[0_20px_60px_-20px_oklch(0.2_0.04_165/0.55)] sm:p-8">
            <div className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-clay-500/15 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-10 -left-8 size-40 rounded-full bg-brand-400/10 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wide text-brand-50/75">
                  <HeartPulse
                    className="size-4 text-clay-400"
                    aria-hidden="true"
                  />
                  WeCare care search
                </span>
                <span className="rounded-full border border-brand-50/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-brand-50/75 backdrop-blur-sm">
                  Live directory
                </span>
              </div>

              <div className="flex items-center justify-center py-6 sm:py-8">
                <div className="relative flex items-center justify-center">
                  <div className="absolute size-40 rounded-full bg-brand-400/10 blur-2xl" aria-hidden="true" />
                  <svg
                    viewBox="0 0 32 32"
                    className="relative size-40 drop-shadow-[0_8px_24px_oklch(0.7_0.12_45/0.15)] sm:size-48"
                    aria-hidden="true"
                  >
                    <g
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path
                        d="M16 24.5C14.2 23.4 8 19 8 13.5C8 10.8 10.1 8.8 12.7 8.8C14.2 8.8 15.4 9.5 16 10.7C16.6 9.5 17.8 8.8 19.3 8.8C21.9 8.8 24 10.8 24 13.5C24 19 17.8 23.4 16 24.5Z"
                        stroke="var(--color-brand-50)"
                        strokeWidth="1.25"
                      />
                      <path
                        d="M8.4 16H12.4L13.2 17.4L14.8 12.8L16.5 18.2L17.5 16H23.6"
                        stroke="var(--color-clay-400)"
                        strokeWidth="1.15"
                      />
                    </g>
                  </svg>
                </div>
              </div>

              <ul className="grid gap-3 border-t border-brand-50/15 pt-5 text-sm text-brand-50/85">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/10">
                    <Search
                      className="size-3.5 text-clay-300"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="pt-0.5">Search verified specialists by specialty and city</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/10">
                    <BadgeCheck
                      className="size-3.5 text-clay-300"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="pt-0.5">Compare real profiles, consultation fees, and availability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/10">
                    <CalendarCheck2
                      className="size-3.5 text-clay-300"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="pt-0.5">Keep the next care step organized in one place</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
