import React from 'react';
import { ChevronRight, ListChecks, CalendarClock, FileBadge2, Rocket } from 'lucide-react';
import { mainProcessSteps } from '../data';

// Icon mapping for dynamic icon rendering
const iconMap: { [key: string]: React.ComponentType<any> } = {
  'list-checks': ListChecks,
  'calendar-clock': CalendarClock,
  'file-badge-2': FileBadge2,
  'rocket': Rocket
};

const Process: React.FC = () => {
  return (
    <section id="process" className="relative z-10 pt-10 pb-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-center">How We Work</h2>
        <p className="text-zinc-400 text-center mt-3">Transparent steps from discovery to delivery.</p>
        <div className="mt-10">
          <div className="relative">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              {mainProcessSteps.map((step) => {
                const IconComponent = iconMap[step.icon];
                return (
                  <div key={step.id} className="relative text-center">
                    <div className="mx-auto h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {IconComponent && <IconComponent className={`w-5 h-5 ${step.color}`} strokeWidth={1.5} />}
                    </div>
                    <h3 className="mt-3 text-sm font-semibold tracking-tight">{step.title}</h3>
                    <p className="mt-1 text-xs text-zinc-400">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-8 text-center">
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-sm font-medium"
            >
              Start your project
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
