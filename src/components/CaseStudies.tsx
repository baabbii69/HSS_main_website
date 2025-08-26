import React from 'react';
import { Clock, FolderOpen, Building2, School } from 'lucide-react';
import { caseStudies } from '../data';

// Icon mapping for dynamic icon rendering
const iconMap: { [key: string]: React.ComponentType<any> } = {
  'folder-open': FolderOpen,
  'building-2': Building2,
  'school': School
};

const CaseStudies: React.FC = () => {
  return (
    <section className="relative z-10 pt-10 pb-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Case Studies & Testimonials</h2>
          <span className="hidden sm:inline-flex items-center gap-2 text-xs text-zinc-400">
            <Clock className="w-4 h-4" strokeWidth={1.5} />
            New stories coming soon
          </span>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((caseStudy) => {
            const IconComponent = iconMap[caseStudy.icon];
            return (
              <div 
                key={caseStudy.id}
                className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-6"
              >
                <div className="flex items-center gap-3">
                  {IconComponent && <IconComponent className={`w-5 h-5 ${caseStudy.color}`} strokeWidth={1.5} />}
                  <h3 className="text-base font-semibold tracking-tight">{caseStudy.title}</h3>
                </div>
                <p className="text-sm text-zinc-400 mt-2">{caseStudy.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
