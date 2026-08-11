import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Phone, Mail, CheckCircle2, Sparkles, ArrowRight, AlertCircle } from 'lucide-react';
import { BookingFormData, GrowthAuditResult } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  auditContext?: GrowthAuditResult | null;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  preselectedService = '',
  auditContext = null
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    service: preselectedService || 'AI Funnels & Automations',
    company: '',
    budget: '$3,000 - $10,000',
    message: '',
    preferredDate: '',
    preferredTime: 'Morning (10:00 AM IST)'
  });

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
    if (auditContext) {
      setFormData((prev) => ({
        ...prev,
        company: auditContext.brandName || prev.company,
        message: `Generated AI Audit Score: ${auditContext.overallScore}/100. ROAS Target: ${auditContext.projectedRoasMultiplier}.`
      }));
    }
  }, [preselectedService, auditContext]);

  const [loading, setLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setErrorMessage('Please enter your name, email, and phone number.');
      return;
    }

    setErrorMessage(null);
    setLoading(true);

    try {
      const response = await fetch('/api/book-consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      setLoading(false);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to book consultation');
      }

      setBookingSuccess(data);
    } catch (err: any) {
      setLoading(false);
      setErrorMessage(err.message || 'Error submitting booking. Please call 7003316830 directly.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="glass-card max-w-xl w-full rounded-2xl border border-[#25d1f4]/30 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-[#191f31] bg-[#0f172a] flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#25d1f4]/10 text-[#25d1f4]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-space text-lg font-bold text-white">Book Strategy Call</h3>
              <p className="text-xs text-[#bbc9ce]">Consult with Inaara Growth Architects</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#151b2d] text-[#bbc9ce] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {bookingSuccess ? (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-[#25d1f4]/20 border border-[#25d1f4] flex items-center justify-center mx-auto text-[#25d1f4]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-[10px] font-space uppercase tracking-widest px-3 py-1 bg-[#191f31] text-[#25d1f4] rounded font-mono">
                  REF: {bookingSuccess.bookingId}
                </span>
                <h4 className="font-space text-2xl font-bold text-white mt-2">Strategy Call Confirmed!</h4>
                <p className="text-xs text-[#bbc9ce] mt-1">
                  We have registered your session. An Inaara lead strategist will reach out to you directly at <span className="text-[#25d1f4] font-mono">{formData.phone}</span>.
                </p>
              </div>

              <div className="bg-[#070d1f] p-4 rounded-xl border border-[#191f31] text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#859398]">Service Target:</span>
                  <span className="font-bold text-white">{formData.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#859398]">Preferred Window:</span>
                  <span className="font-mono text-[#25d1f4]">{formData.preferredDate || 'Earliest Slot'} ({formData.preferredTime})</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:7003316830"
                  className="w-full btn-secondary py-3 rounded text-xs font-space font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#25d1f4]" />
                  <span>Call Now: 7003316830</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full btn-primary py-3 rounded text-xs font-space font-bold uppercase tracking-wider"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-lg bg-[#93000a]/30 border border-[#ffb4ab]/40 text-[#ffb4ab] text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div>
                <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-1.5 font-semibold">
                  Select Growth Service *
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="AI Funnels & Automations">AI Funnels & Automations</option>
                  <option value="Performance Marketing (Ads)">Performance Marketing (Paid Ads)</option>
                  <option value="Full Stack Web Development">Full Stack Web Development</option>
                  <option value="SMM & Viral Video Production">SMM & Viral Video Production</option>
                  <option value="Custom Software / SaaS Dev">Custom Software / SaaS Dev</option>
                  <option value="SEO Dominance">SEO Dominance</option>
                  <option value="Complete Agency Growth System">Complete Agency Growth System</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-1.5 font-semibold">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Smith"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-1.5 font-semibold">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 70033 16830"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-1.5 font-semibold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-1.5 font-semibold">
                    Company / Brand Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Brand Co."
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-1.5 font-semibold">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-1.5 font-semibold">
                    Preferred Time Window
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="Morning (10:00 AM IST)">Morning (10:00 AM IST)</option>
                    <option value="Afternoon (02:00 PM IST)">Afternoon (02:00 PM IST)</option>
                    <option value="Evening (06:00 PM IST)">Evening (06:00 PM IST)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-1.5 font-semibold">
                  Brief Project Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your current bottleneck, target timeline, or budget..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-3.5 rounded-lg font-space text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-2"
              >
                {loading ? (
                  <span>Reserving Slot...</span>
                ) : (
                  <>
                    <span>Confirm Strategy Call</span>
                    <ArrowRight className="w-4 h-4 text-black" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#191f31] bg-[#070d1f] text-center text-xs text-[#859398] font-mono">
          Direct Line Support: 7003316830 | 9073568772
        </div>
      </div>
    </div>
  );
};
