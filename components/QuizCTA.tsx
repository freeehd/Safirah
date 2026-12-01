"use client";

import type React from "react";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import FlowerBloom from "./FlowerBloom";
import GardenStem from "./GardenStem";
import GrassWave from "./GrassWave";
import "./QuizCTA.css"; // keep your existing css (class hooks are preserved)

const wateringCanGif = "/assets/watering-can.gif";

interface QuizCTAProps {
  onStartQuiz: () => void;
}

const QuizCTA: React.FC<QuizCTAProps> = ({ onStartQuiz }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isBlooming, setIsBlooming] = useState(false);
  const [bloomTrigger, setBloomTrigger] = useState(0);
  const [bloomShown, setBloomShown] = useState(false);
  const [floaters, setFloaters] = useState<Array<{ id: number; dx: number; dy: number; size: number; dur: number }>>([]);
  const [gardenBlooms, setGardenBlooms] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      size: number;
      rot: number;
      scale: number;
      delay: number;
      z: number;
      petalStart: string;
      petalEnd: string;
      centerStart: string;
      centerEnd: string;
    }>
  >([]);
  const floaterIdRef = useRef(0);

  // — Reveal animation —
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const heading = section.querySelector("h2");
    const paragraph = section.querySelector("p.section-subtitle");
    const cards = section.querySelectorAll(".bullet-card");
    const icons = section.querySelectorAll(".bullet-card .card-icon");
    const buttonContainer = section.querySelector(".button-container");

    gsap.set([heading, paragraph, buttonContainer], { autoAlpha: 0, y: 40 });
    (cards as NodeListOf<HTMLElement>).forEach((c) => c.classList.add("no-breathe"));

    gsap.set(cards, {
      autoAlpha: 0,
      y: 28,
      scale: 0.96,
      filter: "blur(10px)",
      transformOrigin: "50% 50%",
    });
    gsap.set(icons, {
      autoAlpha: 0,
      y: 8,
      scale: 0.6,
      filter: "blur(4px)",
      transformOrigin: "50% 50%",
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const tl = gsap.timeline({ defaults: { ease: "cubic-bezier(0.34, 1.56, 0.64, 1)" } });
          tl.to(heading, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out" })
            .to(paragraph, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.5")
            .to(
              cards,
              {
                keyframes: [
                  { autoAlpha: 1, y: 0, filter: "blur(0px)", scale: 1.02, duration: 0.55, ease: "back.out(1.6)" },
                  { scale: 1.0, duration: 0.18, ease: "power1.out" },
                ],
                stagger: { each: 0.12, from: "start" },
              },
              ">+0.05"
            )
            .to(
              icons,
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                duration: 0.55,
                ease: "back.out(2)",
                stagger: { each: 0.12, from: "start" },
              },
              "<+0.06"
            )
            .add(() => (cards as NodeListOf<HTMLElement>).forEach((c) => c.classList.remove("no-breathe")), ">-=0.05")
            .to(buttonContainer, { autoAlpha: 1, y: 0, duration: 0.75, ease: "power2.out" }, ">+0.05");

          observer.unobserve(section);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // — Launch the quiz with a blooming garden moment —
  const onGo = () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 640;
    const count = isMobile ? 6 : 8;
    const palette = { petalStart: "#9FD7C7", petalEnd: "#2A7F62", centerStart: "#FFE5A8", centerEnd: "#F4C95D" };

    const items: Array<{
      id: number;
      x: number;
      y: number;
      size: number;
      rot: number;
      scale: number;
      delay: number;
      z: number;
      petalStart: string;
      petalEnd: string;
      centerStart: string;
      centerEnd: string;
    }> = [];

    const start = 20;
    const span = 60;
    const baseY = [96.8, 94.2];

    for (let i = 0; i < count; i++) {
      const id = ++floaterIdRef.current;
      const row = i % 2;
      const t = i / (count - 1);
      const arcY = 4 * (1 - Math.pow(2 * t - 1, 2));
      const x = start + span * t + (Math.random() - 0.5) * 0.8;
      const y = baseY[row] - arcY + (Math.random() - 0.5) * 0.4;

      const baseSize = row === 0 ? (isMobile ? 100 : 120) : isMobile ? 80 : 100;
      const varSize = row === 0 ? (isMobile ? 40 : 55) : isMobile ? 30 : 40;
      const size = baseSize + Math.random() * varSize;

      items.push({
        id,
        x,
        y,
        size,
        rot: (Math.random() - 0.5) * 8,
        scale: row === 0 ? 1.0 : 0.92,
        delay: i * 0.08 + Math.random() * 0.03,
        z: row === 0 ? 2 : 1,
        ...palette,
      });
    }

    setGardenBlooms(items);
    setIsBlooming(true);
    spawnFloatingBlooms(2);

    window.setTimeout(() => {
      setGardenBlooms([]);
      setIsBlooming(false);
      onStartQuiz();
    }, 1600);
  };

  return (
    <section
      ref={sectionRef}
      className="quiz-cta-section relative mx-auto max-w-7xl overflow-hidden"
      aria-labelledby="quiz-cta-heading"
    >
      {/* ground layer */}
      <GrassWave className="grass-wave" />

      {/* garden blooms layer */}
      <div className="garden-layer" aria-hidden>
        {gardenBlooms.map((g) => (
          <div
            key={g.id}
            className="garden-bloom"
            style={{
              left: `${g.x}%`,
              top: `${g.y}%`,
              transform: `translate(-50%, -50%) rotate(${g.rot}deg) scale(${g.scale})`,
              zIndex: g.z,
            }}
          >
            <GardenStem
              className="garden-stem"
              width={Math.max(40, g.size * 0.18)}
              height={Math.max(90, g.size * 0.62)}
              variant={g.z === 3 ? "both" : g.z === 2 ? "left" : "right"}
            />
            <span className="ground-shadow" />
            <FlowerBloom
              className="flower"
              playTrigger={g.id}
              size={g.size}
              delay={g.delay}
              glow={false}
              showRing={false}
              idSuffix={g.id}
            />
          </div>
        ))}
      </div>

      {/* content */}
      <div className="quiz-cta-text relative z-10 text-center max-w-5xl mx-auto">
        <h2
          id="quiz-cta-heading"
          className="font-playfair text-4xl sm:text-5xl leading-tight tracking-tight text-[color:var(--text-color,#57534E)] mt-3"
        >
          Why Do I Feel Stuck When I'm Doing Everything Right?
        </h2>
        <p className="section-subtitle font-lato text-base sm:text-lg mt-4 opacity-90 text-[color:var(--text-color,#57534E)]">
          The free Alignment Quiz for ambitious Muslim women
        </p>

        {/* bullets */}
        <div className="bullet-cards mt-8 grid gap-3 sm:gap-4 sm:grid-cols-3">
          {[
            "See the pattern behind what's been keeping you stuck",
            "Understand where your intentions and actions may feel out of alignment",
            "Leave with a clearer next step based on the support you need",
          ].map((text, i) => (
            <div
              key={i}
              className="bullet-card text-left"
            >
              <span className="card-icon mr-2 inline-flex" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <defs>
                    <radialGradient id="cardPetalGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#9FD7C7" />
                      <stop offset="100%" stopColor="#2A7F62" />
                    </radialGradient>
                  </defs>
                  <g fill="url(#cardPetalGrad)">
                    <ellipse cx="12" cy="7" rx="3" ry="5" />
                    <ellipse cx="12" cy="17" rx="3" ry="5" />
                    <ellipse cx="7" cy="12" rx="5" ry="3" />
                    <ellipse cx="17" cy="12" rx="5" ry="3" />
                  </g>
                  <circle cx="12" cy="12" r="2.6" fill="#F4C95D" />
                </svg>
              </span>
              <span className="font-lato text-sm sm:text-[15px] leading-relaxed text-[color:var(--text-color,#57534E)]">
                {text}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="button-container mt-8 sm:mt-10">
          {bloomShown && <FlowerBloom className="bloom-animation pointer-events-none" size={300} playTrigger={bloomTrigger} />}

          <div className="bloom-floaters pointer-events-none" aria-hidden>
            {floaters.map((f) => (
              <div
                key={f.id}
                className="bloom-floater"
                style={
                  {
                    ["--dx" as any]: `${f.dx}px`,
                    ["--dy" as any]: `${f.dy}px`,
                    ["--bloom-dur" as any]: `${f.dur}s`,
                  } as React.CSSProperties
                }
              >
                <FlowerBloom playTrigger={f.id} size={f.size} />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="quiz-cta-button relative inline-flex items-center justify-center"
            aria-label="Find My Alignment"
            onClick={onGo}
            onFocus={triggerMainBloom}
            onTouchStart={triggerMainBloom}
          >
            <span>Find My Alignment</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h11M10 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default QuizCTA;
