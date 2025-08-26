import React, { useEffect, useRef } from "react";
import {
  Sparkles,
  ArrowRight,
  Layers,
  ShieldCheck,
  Lock,
  Code,
  Smartphone,
  ShoppingBag,
  TestTube,
  MapPin,
  Zap,
  Navigation,
  HeartHandshake ,
} from "lucide-react";
import { companyInfo } from "../data";

const Hero: React.FC = () => {
  const tiltWrapRef = useRef<HTMLDivElement>(null);
  const tiltCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tiltWrap = tiltWrapRef.current;
    const tiltCard = tiltCardRef.current;

    if (!tiltWrap || !tiltCard) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = tiltWrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      tiltCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
      tiltCard.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    };

    tiltWrap.addEventListener("mousemove", handleMouseMove);
    tiltWrap.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      tiltWrap.removeEventListener("mousemove", handleMouseMove);
      tiltWrap.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur">
            <Sparkles className="w-4 h-4 text-cyan-300" strokeWidth={1.5} />
            Integrity • Innovation • Client-first
          </span>
          <h1 className="mt-6 text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-none">
            {companyInfo.tagline}
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg text-zinc-400">
            {companyInfo.description}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-medium text-white transition-all border border-cyan-500/30 bg-gradient-to-b from-cyan-600/30 to-cyan-500/10 hover:from-cyan-600/40 hover:to-cyan-500/20 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Request a Meeting
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </span>
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition bg-cyan-500/10"></span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium border border-white/15 bg-white/5 hover:bg-white/10 backdrop-blur"
            >
              <Layers className="w-4 h-4" strokeWidth={1.5} />
              Explore Our Services
            </a>
          </div>
        </div>

        {/* 3D Showcase */}
        <div ref={tiltWrapRef} className="relative mt-14 sm:mt-20">
          <div className="absolute inset-0 -top-10 mx-auto h-56 max-w-6xl rounded-3xl bg-gradient-to-r from-cyan-500/20 via-violet-500/15 to-emerald-400/20 blur-3xl"></div>
          <div
            ref={tiltCardRef}
            className="relative mx-auto rounded-3xl border border-white/10 bg-zinc-950/80 backdrop-blur-2xl shadow-2xl overflow-hidden"
            style={{
              transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3">
              {/* Left column: highlights */}
              <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center">
                    <ShieldCheck
                      className="w-5 h-5 text-white"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">
                      Enterprise-grade
                    </p>
                    <p className="text-xs text-zinc-400">
                      Secure • Scalable • Reliable
                    </p>
                  </div>
                </div>
                <div className="mt-5 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <p className="text-xs text-zinc-400">
                      24/7 delivery capability
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-cyan-300" strokeWidth={1.5} />
                    <p className="text-xs text-zinc-400">
                      Built-in security and compliance
                    </p>
                  </div>
                </div>
              </div>

              {/* Center: message */}
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {companyInfo.name}
                    </h3>
                    <p className="text-zinc-400 mt-1">
                      Adama, Ethiopia • Global delivery partner
                    </p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <MapPin
                      className="w-4 h-4 text-white/80"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-600/10 border border-white/10 p-4">
                    <div className="flex items-center gap-2">
                      <Code
                        className="w-4 h-4 text-cyan-300"
                        strokeWidth={1.5}
                      />
                      <p className="text-sm font-medium">Custom Software</p>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Secure, multi-tenant, scalable
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-emerald-500/10 to-cyan-600/10 border border-white/10 p-4">
                    <div className="flex items-center gap-2">
                      <Smartphone
                        className="w-4 h-4 text-emerald-300"
                        strokeWidth={1.5}
                      />
                      <p className="text-sm font-medium">Mobile & UX</p>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Polished, accessible, intuitive
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-violet-500/10 to-fuchsia-600/10 border border-white/10 p-4">
                    <div className="flex items-center gap-2">
                      <ShoppingBag
                        className="w-4 h-4 text-fuchsia-300"
                        strokeWidth={1.5}
                      />
                      <p className="text-sm font-medium">E-commerce</p>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Growth-focused, seamless
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-600/10 border border-white/10 p-4">
                    <div className="flex items-center gap-2">
                      <TestTube
                        className="w-4 h-4 text-amber-300"
                        strokeWidth={1.5}
                      />
                      <p className="text-sm font-medium">QA & Testing</p>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Automation • Performance
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: quick actions */}
              <div className="p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-white/10 bg-zinc-900/40">
                <h4 className="text-base font-semibold tracking-tight flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-300" strokeWidth={1.5} />
                  Start in days, not months
                </h4>
                <p className="text-sm text-zinc-400 mt-2">
                  Discovery, scope, and delivery with transparent milestones.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a
                    href="#process"
                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition flex flex-col gap-2"
                  >
                    <Navigation
                      className="w-5 h-5 text-cyan-300"
                      strokeWidth={1.5}
                    />
                    <span className="text-xs font-medium">Our Process</span>
                  </a>
                  <a
                    href="#contact"
                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition flex flex-col gap-2"
                  >
                    <HeartHandshake
                      className="w-5 h-5 text-emerald-300"
                      strokeWidth={1.5}
                    />
                    <span className="text-xs font-medium">Talk to Us</span>
                  </a>
                </div>
                <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Available for new engagements
                </div>
              </div>
            </div>
          </div>

          {/* Floating service badges */}
          <div className="hidden sm:block">
            <div className="absolute -top-6 -left-4 sm:left-[-3rem]">
              <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-3 hover:-translate-y-1 transition">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-cyan-300" strokeWidth={1.5} />
                  <span className="text-xs font-medium">Architecture</span>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 right-0 sm:right-[-3rem]">
              <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-3 hover:-translate-y-1 transition">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 text-violet-300">
                    <div className="w-4 h-4 rounded-full bg-violet-300"></div>
                  </div>
                  <span className="text-xs font-medium">Cloud</span>
                </div>
              </div>
            </div>
            <div className="absolute top-40 -right-2 sm:right-[-4rem]">
              <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-3 hover:-translate-y-1 transition">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 text-emerald-300">
                    <div className="w-4 h-4 rounded-full bg-emerald-300"></div>
                  </div>
                  <span className="text-xs font-medium">Performance</span>
                </div>
              </div>
            </div>
            <div className="absolute top-40 -left-2 sm:left-[-4rem]">
              <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-3 hover:-translate-y-1 transition">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className="w-4 h-4 text-amber-300"
                    strokeWidth={1.5}
                  />
                  <span className="text-xs font-medium">Security</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
