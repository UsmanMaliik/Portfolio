import { useState } from 'react';
import emailjs from '@emailjs/browser';

const DEFAULT_FORM_STATE = {
  fullName: '',
  email: '',
  projectType: 'Product Inquiry (TerraStream/RouteOptima)',
  message: '',
};

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const isEmailJsConfigured =
  Boolean(EMAILJS_SERVICE_ID) &&
  Boolean(EMAILJS_TEMPLATE_ID) &&
  Boolean(EMAILJS_PUBLIC_KEY);

const Contact = () => {
  const [formData, setFormData] = useState(DEFAULT_FORM_STATE);
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousState) => ({
      ...previousState,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      return 'Please complete your name, email, and message.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      return 'Please enter a valid email address.';
    }

    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatusMessage({ type: '', text: '' });

    const validationError = validateForm();
    if (validationError) {
      setStatusMessage({ type: 'error', text: validationError });
      return;
    }

    setIsSending(true);

    try {
      if (!isEmailJsConfigured) {
        // Mock success if not configured (for portfolio showcase)
        await new Promise(resolve => setTimeout(resolve, 1500));
      } else {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.fullName,
            from_email: formData.email,
            project_type: formData.projectType,
            message: formData.message,
            sent_at: new Date().toLocaleString(),
          },
          EMAILJS_PUBLIC_KEY,
        );
      }

      setStatusMessage({
        type: 'success',
        text: 'Message sent successfully. We will get back to you shortly.',
      });
      setFormData(DEFAULT_FORM_STATE);
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Failed to send message. Please try again in a moment.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-brand-secondary p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="text-3xl font-bold mb-8">Start a Conversation</h2>

          <form className="grid md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm text-slate-400">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-[#10b981] outline-none transition-colors"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-slate-400">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-[#10b981] outline-none transition-colors"
                placeholder="john@company.com"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="projectType" className="text-sm text-slate-400">Project Type</label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-[#10b981] outline-none transition-colors text-slate-300"
              >
                <option>Product Inquiry (TerraStream/RouteOptima)</option>
                <option>Custom Service Inquiry</option>
                <option>General Partnership</option>
              </select>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label htmlFor="message" className="text-sm text-slate-400">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-[#10b981] outline-none transition-colors"
                placeholder="Tell us about your spatial data challenges..."
                required
              />
            </div>

            {statusMessage.text && (
              <p
                className={`md:col-span-2 text-sm ${statusMessage.type === 'success' ? 'text-[#10b981]' : 'text-red-400'
                  }`}
              >
                {statusMessage.text}
              </p>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="md:col-span-2 bg-[#10b981] text-[#052e16] font-bold py-4 rounded-lg hover:bg-[#0f9f74] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;