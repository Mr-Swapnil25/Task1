import React from 'react';
import { Capability } from '../types';
import { 
  X, Megaphone, TrendingUp, Code, Video, Cpu, Search, Bot, Filter, 
  CheckCircle, Clock, Award, ArrowRight, Sparkles 
} from 'lucide-react';

interface CapabilityModalProps {
  capability: Capability | null;
  onClose: () => void;
  onBookService: (serviceName: string) => void;
}

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'Megaphone': return Megaphone;
    case 'TrendingUp': return TrendingUp;
    case 'Code': return Code;
    case 'Video': return Video;
    case 'Cpu': return Cpu;
    case 'Search': return Search;
    case 'Bot': return Bot;
    case 'Filter': return Filter;
    default: return Sparkles;
  }
};

export const CapabilityModal: React.FC<CapabilityModalProps> = ({
  capability,
  onClose,
  onBookService
}) => {
  if (!capability) return null;

  const IconComp = getIconComponent(capability.icon);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="glass-card max-w-2xl w-full rounded-xl border border-[#25d1f4]/30 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[#191f31] flex justify-between items-start bg-[#0f172a]">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-[#25d1f4]/10 border border-[#25d1f4]/30 text-[#25d1f4]">
              <IconComp className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-space uppercase tracking-widest text-[#25d1f4] font-bold">
                {capability.category}
              </span>
              <h3 className="font-space text-2xl font-bold text-white">{capability.title}</h3>
              <p className="text-xs text-[#bbc9ce]">{capability.subtitle}</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#151b2d] text-[#bbc9ce] hover:text-white hover:bg-[#23293c] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          <div>
            <h4 className="font-space text-xs font-bold text-[#859398] uppercase tracking-wider mb-2">Overview</h4>
            <p className="text-sm text-[#dce1fb] leading-relaxed bg-[#070d1f] p-4 rounded-lg border border-[#191f31]">
              {capability.description}
            </p>
          </div>

          {/* Impact & Timeline Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#151b2d] p-4 rounded-lg border border-[#25d1f4]/20 flex items-start gap-3">
              <Award className="w-5 h-5 text-[#25d1f4] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-space uppercase text-[#859398]">Expected ROI / Impact</span>
                <span className="text-xs font-bold text-white">{capability.expectedImpact}</span>
              </div>
            </div>

            <div className="bg-[#151b2d] p-4 rounded-lg border border-[#7C3AED]/20 flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-space uppercase text-[#859398]">Deployment Timeline</span>
                <span className="text-xs font-bold text-white">{capability.avgTimeline}</span>
              </div>
            </div>
          </div>

          {/* Key Deliverables */}
          <div>
            <h4 className="font-space text-xs font-bold text-[#859398] uppercase tracking-wider mb-3">Key Deliverables Included</h4>
            <ul className="space-y-2.5">
              {capability.fullDeliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs text-[#dce1fb]">
                  <CheckCircle className="w-4 h-4 text-[#25d1f4] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-space text-xs font-bold text-[#859398] uppercase tracking-wider mb-2">Technologies & Platforms</h4>
            <div className="flex flex-wrap gap-2">
              {capability.techStack.map((tech, idx) => (
                <span key={idx} className="px-3 py-1 bg-[#191f31] border border-[#3c494d]/30 rounded text-xs text-[#25d1f4] font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-6 border-t border-[#191f31] bg-[#070d1f] flex flex-col sm:flex-row gap-3 justify-between items-center">
          <a href="tel:7003316830" className="text-xs text-[#bbc9ce] hover:text-[#25d1f4] font-mono">
            Direct Line: 7003316830
          </a>
          <button
            onClick={() => {
              onClose();
              onBookService(capability.title);
            }}
            className="w-full sm:w-auto btn-primary px-6 py-3 rounded text-xs font-space font-bold uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <span>Request {capability.title} Strategy</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
