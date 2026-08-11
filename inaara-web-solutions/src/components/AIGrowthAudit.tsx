import React, { useState } from 'react';
import { GrowthAuditInput, GrowthAuditResult } from '../types';
import { 
  Bot, Sparkles, Zap, CheckCircle2, ArrowRight, ShieldCheck, 
  RotateCcw, Phone, BarChart2, Cpu, AlertCircle 
} from 'lucide-react';

interface AIGrowthAuditProps {
  onBookConsultationWithAudit: (audit: GrowthAuditResult) => void;
}

export const AIGrowthAudit: React.FC<AIGrowthAuditProps> = ({ onBookConsultationWithAudit }) => {
  const [formData, setFormData] = useState<GrowthAuditInput>({
    brandName: '',
    industry: 'E-Commerce',
    currentRevenue: '$10k - $50k / mo',
    targetGoal: 'Scale lead flow and automate client acquisition',
    primaryBottleneck: 'Inconsistent ad ROAS and high manual follow-up labor'
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [auditResult, setAuditResult] = useState<GrowthAuditResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const steps = [
    'Analyzing brand positioning & competitive landscape...',
    'Evaluating conversion funnel friction & drop-off rates...',
    'Synthesizing AI lead automation & performance ad targets...',
    'Generating 4-phase growth roadmap & ROAS projection...'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.brandName.trim()) {
      setErrorMessage('Please enter your Brand or Company name.');
      return;
    }

    setErrorMessage(null);
    setLoading(true);
    setLoadingStep(0);

    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 900);

    try {
      const response = await fetch('/api/growth-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      clearInterval(stepInterval);
      setLoading(false);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate audit');
      }

      setAuditResult(data);
    } catch (err: any) {
      clearInterval(stepInterval);
      setLoading(false);
      setErrorMessage(err.message || 'Error connecting to AI Audit Engine. Please try again.');
    }
  };

  return (
    <section id="ai-audit" className="py-24 px-5 md:px-8 max-w-[1280px] mx-auto relative">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-[#25d1f4]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 bg-[#191f31] px-4 py-2 rounded-full border border-[#25d1f4]/30 mb-4">
          <Bot className="w-4 h-4 text-[#25d1f4] animate-bounce" />
          <span className="font-space text-xs text-[#25d1f4] tracking-widest uppercase font-semibold">
            Instant Gemini AI Growth Diagnostics
          </span>
        </div>
        <h2 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
          Generate Your Free <span className="text-gradient">AI Growth Strategy</span> Audit
        </h2>
        <p className="text-sm md:text-base text-[#bbc9ce] leading-relaxed">
          Input your business details below. Our Gemini-powered AI engine will analyze your bottleneck and construct a bespoke 4-stage growth roadmap in seconds.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {!auditResult ? (
          /* Input Form */
          <div className="glass-card p-6 sm:p-10 rounded-2xl border border-[#25d1f4]/25 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {errorMessage && (
                <div className="p-4 rounded-lg bg-[#93000a]/30 border border-[#ffb4ab]/40 text-[#ffb4ab] text-xs flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                    Brand / Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Tech Solutions"
                    value={formData.brandName}
                    onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                    Industry / Vertical
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  >
                    <option value="E-Commerce">E-Commerce & Retail</option>
                    <option value="SaaS & Software">SaaS & Software</option>
                    <option value="Professional Services / Agency">Professional Services / Agency</option>
                    <option value="Real Estate">Real Estate & Property</option>
                    <option value="Healthcare & Wellness">Healthcare & Wellness</option>
                    <option value="Education & EdTech">Education & EdTech</option>
                    <option value="Local Business">Local Business</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                    Current Monthly Revenue
                  </label>
                  <select
                    value={formData.currentRevenue}
                    onChange={(e) => setFormData({ ...formData, currentRevenue: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  >
                    <option value="Under $10k / mo">Under $10k / mo</option>
                    <option value="$10k - $50k / mo">$10k - $50k / mo</option>
                    <option value="$50k - $200k / mo">$50k - $200k / mo</option>
                    <option value="$200k+ / mo">$200k+ / mo</option>
                  </select>
                </div>

                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                    Primary Growth Goal
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Scale to $100k/mo, lower CAC, automate leads"
                    value={formData.targetGoal}
                    onChange={(e) => setFormData({ ...formData, targetGoal: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                  Biggest Bottleneck or Challenge
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe what is holding your growth back (e.g. manual qualification, low website conversions, ad fatigue)..."
                  value={formData.primaryBottleneck}
                  onChange={(e) => setFormData({ ...formData, primaryBottleneck: e.target.value })}
                  className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 rounded-lg font-space text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-3 shadow-lg disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Cpu className="w-5 h-5 animate-spin text-black" />
                    <span>Analyzing Growth Vectors...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-black" />
                    <span>Generate AI Audit Report</span>
                    <ArrowRight className="w-5 h-5 text-black" />
                  </>
                )}
              </button>

              {/* Loading progress bar */}
              {loading && (
                <div className="pt-4 space-y-2 text-center animate-in fade-in">
                  <p className="text-xs font-mono text-[#25d1f4] animate-pulse">
                    {steps[loadingStep]}
                  </p>
                  <div className="w-full bg-[#151b2d] h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-[#25D1F4] to-[#7C3AED] h-full transition-all duration-500 ease-out"
                      style={{ width: `${((loadingStep + 1) / steps.length) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </form>
          </div>
        ) : (
          /* Report Card Output */
          <div className="glass-card p-6 sm:p-10 rounded-2xl border border-[#25d1f4]/40 shadow-2xl space-y-8 animate-in fade-in duration-300">
            
            {/* Header / Score Banner */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-6 border-b border-[#191f31]">
              <div>
                <span className="text-[10px] font-space uppercase tracking-widest px-3 py-1 bg-[#25d1f4]/20 text-[#25d1f4] rounded border border-[#25d1f4]/40 font-bold">
                  Custom AI Audit Complete
                </span>
                <h3 className="font-space text-2xl sm:text-3xl font-bold text-white mt-2">
                  {auditResult.brandName} <span className="text-xs text-[#859398]">({auditResult.industry})</span>
                </h3>
              </div>

              <div className="flex items-center gap-4 bg-[#070d1f] p-4 rounded-xl border border-[#25d1f4]/30">
                <div className="text-center">
                  <span className="text-[10px] font-space uppercase text-[#859398] block">Growth Readiness</span>
                  <span className="font-space text-3xl font-bold text-gradient">
                    {auditResult.overallScore}/100
                  </span>
                </div>
                <div className="w-px h-8 bg-[#191f31]" />
                <div className="text-center">
                  <span className="text-[10px] font-space uppercase text-[#859398] block">Projected ROAS</span>
                  <span className="font-mono text-xl font-bold text-[#25d1f4]">
                    {auditResult.projectedRoasMultiplier}
                  </span>
                </div>
              </div>
            </div>

            {/* Executive Summary */}
            <div>
              <h4 className="font-space text-xs uppercase tracking-wider text-[#25d1f4] font-bold mb-2 flex items-center gap-2">
                <BarChart2 className="w-4 h-4" />
                Executive Summary
              </h4>
              <p className="text-sm text-[#dce1fb] bg-[#070d1f] p-4 rounded-lg border border-[#191f31] leading-relaxed">
                {auditResult.executiveSummary}
              </p>
            </div>

            {/* 4-Phase Growth Roadmap */}
            <div>
              <h4 className="font-space text-xs uppercase tracking-wider text-[#25d1f4] font-bold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Recommended 4-Phase AI Execution Blueprint
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {auditResult.growthRoadmap.map((item, idx) => (
                  <div key={idx} className="bg-[#151b2d] p-4 rounded-lg border border-[#3c494d]/30 relative">
                    <span className="absolute top-3 right-3 text-[10px] font-mono text-[#859398] font-bold">
                      0{idx + 1}
                    </span>
                    <h5 className="font-space text-sm font-bold text-white mb-1.5">{item.stage}</h5>
                    <p className="text-xs text-[#bbc9ce] leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Automations */}
            <div>
              <h4 className="font-space text-xs uppercase tracking-wider text-[#25d1f4] font-bold mb-3 flex items-center gap-2">
                <Bot className="w-4 h-4" />
                Tailored AI Automations
              </h4>
              <ul className="space-y-2">
                {auditResult.recommendedAutomations.map((auto, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-xs text-[#dce1fb] bg-[#070d1f] p-3 rounded border border-[#191f31]">
                    <CheckCircle2 className="w-4 h-4 text-[#25d1f4] shrink-0" />
                    <span>{auto}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Plan & CTAs */}
            <div className="pt-6 border-t border-[#191f31] flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#070d1f] p-6 rounded-xl">
              <div>
                <span className="text-xs font-bold text-white block mb-1">Ready to Deploy This System?</span>
                <p className="text-xs text-[#bbc9ce]">{auditResult.immediateActionPlan}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setAuditResult(null)}
                  className="btn-secondary px-4 py-2.5 rounded text-xs font-space uppercase tracking-wider font-semibold flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Re-Audit</span>
                </button>

                <button
                  onClick={() => onBookConsultationWithAudit(auditResult)}
                  className="btn-primary px-6 py-2.5 rounded text-xs font-space uppercase tracking-wider font-bold flex items-center justify-center gap-2"
                >
                  <span>Book Implementation Call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
};
