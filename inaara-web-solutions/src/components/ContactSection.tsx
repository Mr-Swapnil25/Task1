import React, { useState } from 'react';
import { Phone, Mail, Send, CheckCircle2, AlertCircle, Clock, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setErrorMessage(null);
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      setLoading(false);

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send inquiry');
      }

      setSuccessMessage(data.message || 'Message sent successfully! Our team will contact you shortly.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err: any) {
      setLoading(false);
      setErrorMessage(err.message || 'Failed to send inquiry. Please call us directly at 7003316830.');
    }
  };

  return (
    <section id="contact" className="py-24 px-5 md:px-8 max-w-[1280px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center space-x-2 text-xs font-space uppercase tracking-widest text-[#25d1f4] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>

          <h2 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight">
            Let's Scale Your Brand
          </h2>

          <p className="text-sm text-[#bbc9ce] leading-relaxed">
            Ready to deploy an AI-powered growth system? Contact our team directly or send us a quick inquiry.
          </p>

          <div className="space-y-4 pt-4">
            <div className="p-4 rounded-xl bg-[#151b2d] border border-[#3c494d]/30 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#25d1f4]/10 text-[#25d1f4]">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-space text-[#859398] uppercase block">Primary Call Desk</span>
                <a href="tel:7003316830" className="font-mono text-sm font-bold text-white hover:text-[#25d1f4]">
                  7003316830
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#151b2d] border border-[#3c494d]/30 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#25d1f4]/10 text-[#25d1f4]">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-space text-[#859398] uppercase block">Secondary Line</span>
                <a href="tel:9073568772" className="font-mono text-sm font-bold text-white hover:text-[#25d1f4]">
                  9073568772
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#151b2d] border border-[#3c494d]/30 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#7C3AED]/10 text-[#7C3AED]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-space text-[#859398] uppercase block">Email Inquiries</span>
                <a href="mailto:hello@inaara.web" className="font-mono text-sm font-bold text-white hover:text-[#25d1f4]">
                  hello@inaara.web
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Form */}
        <div className="lg:col-span-7">
          <div className="glass-card p-6 sm:p-10 rounded-2xl border border-[#25d1f4]/20 shadow-2xl">
            <h3 className="font-space text-2xl font-bold text-white mb-2">Send Direct Message</h3>
            <p className="text-xs text-[#bbc9ce] mb-6">Our lead architects respond within 2 hours.</p>

            {successMessage ? (
              <div className="p-6 rounded-xl bg-[#25d1f4]/10 border border-[#25d1f4] text-[#25d1f4] text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 mx-auto text-[#25d1f4]" />
                <h4 className="font-space text-lg font-bold">Inquiry Transmitted!</h4>
                <p className="text-xs text-[#dce1fb]">{successMessage}</p>
                <button
                  onClick={() => setSuccessMessage(null)}
                  className="btn-primary px-6 py-2 rounded text-xs font-space font-bold uppercase tracking-wider mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMessage && (
                  <div className="p-3.5 rounded-lg bg-[#93000a]/30 border border-[#ffb4ab]/40 text-[#ffb4ab] text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 70033 16830"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@yourbrand.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block font-space text-xs uppercase tracking-wider text-[#bbc9ce] mb-2 font-semibold">
                    Message / Project Goals *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your brand goals, current revenue, and required services..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#151b2d] border border-[#3c494d]/40 focus:border-[#25d1f4] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-4 rounded-lg font-space text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                >
                  {loading ? (
                    <span>Transmitting Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-black" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
