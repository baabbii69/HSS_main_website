import React from 'react';
import { HeartHandshake, ScanLine, FerrisWheel, ShieldCheck, Compass } from 'lucide-react';
import { whyUsFeatures } from '../data';

// Icon mapping for dynamic icon rendering
const iconMap: { [key: string]: React.ComponentType<any> } = {
  'heart-handshake': HeartHandshake,
  'scan-line': ScanLine,
  'ferris-wheel': FerrisWheel,
  'shield-check': ShieldCheck,
  'compass': Compass
};

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="relative z-10 pt-10 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Why Choose Hawi Software Solutions?</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUsFeatures.map((feature) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <div 
                key={feature.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-center gap-3">
                  {IconComponent && <IconComponent className={`w-5 h-5 ${feature.color}`} strokeWidth={1.5} />}
                  <h3 className="text-base font-semibold tracking-tight">{feature.title}</h3>
                </div>
                <p className="text-sm text-zinc-400 mt-2">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
