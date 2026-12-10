import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';
import { validateContactForm, type ContactFormValues } from '../utils/storeLogic';

const INITIAL_CONTACT: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  subject: 'Product Inquiry',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormValues>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<ContactFormValues | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmittedMessage(form);
    setForm(INITIAL_CONTACT);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#8C6726]">Get in Touch</p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#342D26]">
          Contact {BUSINESS_INFO.name}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#61564A]">
          Have a question about our ingredients, bulk gifting, or skincare recommendations? Reach
          out to our Jaipur team and we will respond within one business day.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#FFFCF4] border border-[#342D26]/10">
          {submittedMessage ? (
            <div className="py-6">
              <CheckCircle2
                className="w-10 h-10 text-[#245C40] stroke-[1.5]"
                aria-hidden="true"
              />
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#342D26]">
                Message Sent Successfully
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#61564A]">
                Thank you for contacting {BUSINESS_INFO.name}, {submittedMessage.name}. We have
                recorded your inquiry regarding <strong>{submittedMessage.subject}</strong> and will
                follow up at {submittedMessage.email}.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedMessage(null)}
                className="mt-6 px-5 py-2.5 min-h-[42px] rounded-md border border-[#245C40] text-sm font-medium text-[#245C40] hover:bg-[#245C40] hover:text-[#FFF8E9] transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h2 className="font-display text-2xl font-semibold text-[#342D26]">
                Send Us a Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#342D26]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ananya Sharma"
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#342D26]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="ananya@example.com"
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#342D26]">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26] tabular-nums"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#342D26]"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                  >
                    <option value="Product Inquiry">Product Inquiry</option>
                    <option value="Skincare Advice">Skincare Advice</option>
                    <option value="Order Support">Order Support</option>
                    <option value="Wholesale & Gifting">Wholesale & Gifting</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#342D26]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us how we can help you..."
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                />
                {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 min-h-[44px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Business Details & Hours */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#245C40] text-[#FFF8E9]">
            <h2 className="font-display text-2xl font-semibold text-[#FFF8E9]">
              Jaipur Studio Details
            </h2>
            <p className="mt-2 text-sm text-[#FFF8E9]/80">
              Visit our botanical counter on MI Road or reach us directly during studio hours.
            </p>

            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#D4A85F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#D4A85F]">Address</dt>
                  <dd className="mt-0.5 text-[#FFF8E9]">{BUSINESS_INFO.address}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#D4A85F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#D4A85F]">Phone</dt>
                  <dd className="mt-0.5 tabular-nums">
                    <a href="tel:+919876543210" className="hover:text-[#D4A85F] transition-colors">
                      {BUSINESS_INFO.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#D4A85F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#D4A85F]">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="hover:text-[#D4A85F] transition-colors"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#D4A85F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#D4A85F]">Working Hours</dt>
                  <dd className="mt-0.5">{BUSINESS_INFO.hours}</dd>
                  <dd className="text-xs text-[#FFF8E9]/75 mt-0.5">Sunday: Closed</dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Globe className="w-5 h-5 text-[#D4A85F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#D4A85F]">Website</dt>
                  <dd className="mt-0.5">{BUSINESS_INFO.website}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="p-5 rounded-xl bg-[#F6ECD8] border border-[#342D26]/10 text-xs leading-relaxed text-[#61564A]">
            <p className="font-semibold text-[#342D26]">Sample Business Notice</p>
            <p className="mt-1">
              {BUSINESS_INFO.name} is a sample organic skincare brand created for this website
              project. Address, phone number, email, and prices shown are sample details.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
