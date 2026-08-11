import React from 'react';

interface CapabilitiesGridProps {
  onBookService?: (serviceName: string) => void;
}

export const CapabilitiesGrid: React.FC<CapabilitiesGridProps> = ({ onBookService }) => {
  const capabilities = [
    {
      icon: 'campaign',
      title: 'SMM',
      desc: 'Aggressive social media growth through trend-aligned content and community architecture.'
    },
    {
      icon: 'monitoring',
      title: 'Performance Marketing',
      desc: 'High-ROI ad campaigns built on raw data and psychological triggers.'
    },
    {
      icon: 'code_blocks',
      title: 'Web Dev',
      desc: 'Modern, blazing-fast web applications designed for conversion and SEO dominance.'
    },
    {
      icon: 'movie_edit',
      title: 'Video Editing',
      desc: 'Cinematic short and long-form content engineered to hold attention.'
    },
    {
      icon: 'developer_mode',
      title: 'Software Dev',
      desc: 'Custom internal tools and SaaS products to streamline your core operations.'
    },
    {
      icon: 'search_insights',
      title: 'SEO',
      desc: 'Search engine optimization that lands your brand on page one consistently.'
    },
    {
      icon: 'smart_toy',
      title: 'AI Automations',
      desc: 'Replace manual labor with intelligent bots and automated workflows.'
    },
    {
      icon: 'filter_alt',
      title: 'AI Funnels',
      desc: 'Sales pipelines that use AI to qualify leads and personalize experiences.'
    }
  ];

  return (
    <section id="capabilities" className="py-24 px-[20px] md:px-[24px] max-w-[1280px] mx-auto">
      <h2 className="font-space text-3xl md:text-5xl text-white mb-12 border-b-2 border-[#25d1f4]/30 inline-block pb-2 font-bold tracking-tight">
        Core Capabilities
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {capabilities.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => onBookService && onBookService(item.title)}
            className="glass-card p-6 rounded-lg glow-hover transition-all duration-300 group cursor-pointer"
          >
            <span className="material-symbols-outlined text-[#25d1f4] text-3xl mb-4 group-hover:scale-110 transition-transform block">
              {item.icon}
            </span>
            <h3 className="font-space text-white text-xl mb-2 font-bold">
              {item.title}
            </h3>
            <p className="font-sans text-[#bbc9ce] text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
