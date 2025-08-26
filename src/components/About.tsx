import React from "react";
import { Target, Eye, Users2, ExternalLink } from "lucide-react";
import { companyInfo } from "../data";

const About: React.FC = () => {
  return (
    <section id="about" className="relative z-10 pt-20 pb-16 sm:pt-28 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              About Us
            </h2>
            <p className="mt-4 text-zinc-300 text-base leading-relaxed">
              Hawi Software Solutions (HSS) is a forward-thinking software firm
              based in Adama, Ethiopia. We guide customers into the next
              generation of business innovation with state-of-the-art
              automation, software development, and consultancy solutions.
              Backed by a team of highly skilled professionals and equipped with
              the latest managerial and IT tools, we deliver timely,
              high-quality results—24/7.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl p-5 bg-white/5 border border-white/10">
                <div className="flex items-center gap-2">
                  <Target
                    className="w-5 h-5 text-emerald-300"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-base font-semibold tracking-tight">
                    Mission
                  </h3>
                </div>
                <p className="text-sm text-zinc-400 mt-2">
                  {companyInfo.mission}
                </p>
              </div>
              <div className="rounded-2xl p-5 bg-white/5 border border-white/10">
                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-300" strokeWidth={1.5} />
                  <h3 className="text-base font-semibold tracking-tight">
                    Vision
                  </h3>
                </div>
                <p className="text-sm text-zinc-400 mt-2">
                  {companyInfo.vision}
                </p>
              </div>
            </div>
            <div className="mt-6">
              <h4 className="text-base font-semibold tracking-tight">
                Core Values
              </h4>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {companyInfo.coreValues.map((value, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur p-6">
              <div className="flex items-center gap-2">
                <Users2 className="w-5 h-5 text-violet-300" strokeWidth={1.5} />
                <h3 className="text-base font-semibold tracking-tight">
                  Leadership
                </h3>
              </div>
              <p className="text-sm text-zinc-400 mt-2">
                Our leadership team brings deep expertise in software
                engineering, product strategy, and digital transformation.
              </p>
              <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-sm font-medium">
                    H
                  </div>
                  <div>
                    <p className="text-sm font-medium">HSS Leadership</p>
                    <p className="text-xs text-zinc-500">
                      Profiles coming soon
                    </p>
                  </div>
                </div>
              </div>
              <a
                href={companyInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200"
              >
                Visit Website
                <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
