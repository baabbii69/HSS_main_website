import React from "react";
import {
  ArrowRight,
  Shield,
  KeyRound,
  RotateCw,
  Smartphone,
  Fingerprint,
  Sparkles,
  Accessibility,
  ScreenShare,
  ArrowRight as RouteIcon,
  FileCog,
  CheckCircle,
  Gauge,
  MousePointer,
  MonitorSmartphone,
  RotateCcw,
  Bot,
  FileSearch2,
  Upload,
  Spline,
  Users,
} from "lucide-react";
import { services } from "../data";

// Icon mapping for dynamic icon rendering
const iconMap: { [key: string]: () => JSX.Element } = {
  box: () => <div className="w-5 h-5 bg-white rounded" />,
  globe: () => <div className="w-5 h-5 bg-white rounded-full" />,
  "smartphone-nfc": () => <div className="w-5 h-5 bg-white rounded-lg" />,
  "shopping-cart": () => <div className="w-5 h-5 bg-white rounded" />,
  beaker: () => <div className="w-5 h-5 bg-white rounded" />,
  briefcase: () => <div className="w-5 h-5 bg-white rounded" />,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="relative z-10 pt-10 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Services
          </h2>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white"
          >
            Get a tailored plan
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur hover:bg-white/10 transition p-6"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-10 w-10 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center`}
                >
                  {iconMap[service.icon] ? (
                    iconMap[service.icon]()
                  ) : (
                    <div className="w-5 h-5 bg-white rounded" />
                  )}
                </div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-zinc-400 mt-3">
                {service.description}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    {service.id === "custom-software" && (
                      <Shield
                        className="w-4 h-4 text-cyan-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "custom-software" && index === 1 && (
                      <KeyRound
                        className="w-4 h-4 text-cyan-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "custom-software" && index === 2 && (
                      <RotateCw
                        className="w-4 h-4 text-cyan-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "web-development" && index === 0 && (
                      <Smartphone
                        className="w-4 h-4 text-emerald-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "web-development" && index === 1 && (
                      <Fingerprint
                        className="w-4 h-4 text-emerald-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "mobile-ux" && index === 0 && (
                      <Sparkles
                        className="w-4 h-4 text-violet-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "mobile-ux" && index === 1 && (
                      <Accessibility
                        className="w-4 h-4 text-violet-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "ecommerce" && index === 0 && (
                      <ScreenShare
                        className="w-4 h-4 text-fuchsia-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "ecommerce" && index === 1 && (
                      <RouteIcon
                        className="w-4 h-4 text-fuchsia-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "ecommerce" && index === 2 && (
                      <FileCog
                        className="w-4 h-4 text-fuchsia-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "qa-testing" && index === 0 && (
                      <CheckCircle
                        className="w-4 h-4 text-amber-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "qa-testing" && index === 1 && (
                      <Gauge
                        className="w-4 h-4 text-amber-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "qa-testing" && index === 2 && (
                      <MousePointer
                        className="w-4 h-4 text-amber-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "qa-testing" && index === 3 && (
                      <MonitorSmartphone
                        className="w-4 h-4 text-amber-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "qa-testing" && index === 4 && (
                      <RotateCcw
                        className="w-4 h-4 text-amber-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "qa-testing" && index === 5 && (
                      <Bot
                        className="w-4 h-4 text-amber-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "consultancy" && index === 0 && (
                      <FileSearch2
                        className="w-4 h-4 text-blue-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "consultancy" && index === 1 && (
                      <Upload
                        className="w-4 h-4 text-blue-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "consultancy" && index === 2 && (
                      <Spline
                        className="w-4 h-4 text-blue-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {service.id === "consultancy" && index === 3 && (
                      <Users
                        className="w-4 h-4 text-blue-300"
                        strokeWidth={1.5}
                      />
                    )}
                    {feature}
                  </li>
                ))}
              </ul>

              {service.process && (
                <div className="mt-5">
                  <p className="text-xs font-medium text-zinc-400 uppercase tracking-wide">
                    Process
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {service.process.map((step, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-full text-[11px] bg-zinc-900/60 border border-white/10"
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {service.workflow && (
                <p className="mt-4 text-[11px] text-zinc-400">
                  Workflow: {service.workflow}
                </p>
              )}

              {service.tools && (
                <p className="mt-4 text-[11px] text-zinc-400">
                  Tools: {service.tools}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
