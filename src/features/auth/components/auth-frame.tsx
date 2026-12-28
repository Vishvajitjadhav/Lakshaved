import type { ReactNode } from "react";
import { Logo } from "@/components/layout/logo";

/** Two-panel frame for sign-in screens: graphite brand panel + form card. */
export function AuthFrame({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <section className="bg-inverse text-inverse-ink flex flex-col justify-between gap-10 p-8 md:p-12">
        <Logo />
        <div className="max-w-md space-y-4">
          <h1 className="text-4xl font-semibold md:text-5xl">One focused test a day.</h1>
          <p className="text-lg opacity-80">
            Short papers, honest scores, and the exact topics to fix next. Built for engineers
            aiming at product companies.
          </p>
        </div>
        <p className="text-sm opacity-60">The V of vedh, to pierce, aimed at one dot.</p>
      </section>
      <section className="bg-ground grid place-items-center p-6 md:p-12">
        <div className="bg-surface rounded-card w-full max-w-md space-y-6 p-7 md:p-9">
          {children}
        </div>
      </section>
    </div>
  );
}
