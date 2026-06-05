"use client";

import { useEffect, useState } from "react";
import {
  ClientChoice,
  Delivery,
  Faq,
  Features,
  FinalCta,
  HeroSection,
  MobileApp,
  Operations,
  Partners,
  RevenueProof,
  Steps,
  Templates,
  TrustStrip,
} from "./sections";

export function HomePage() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const target = document.querySelector("[data-counter]");
    if (!target) {
      return;
    }

    let hasCounted = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasCounted) {
          return;
        }

        hasCounted = true;
        const startedAt = performance.now();
        const duration = 1300;

        const tick = (now: number) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounter(Math.floor(500 * eased));

          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.8 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <HeroSection counter={counter} />
      <Partners />
      <TrustStrip />
      <ClientChoice />
      <Operations />
      <Features />
      <MobileApp />
      <RevenueProof />
      <Templates />
      <Steps />
      <Delivery />
      <Faq />
      <FinalCta />
    </main>
  );
}
