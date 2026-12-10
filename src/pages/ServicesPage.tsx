import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, ShoppingBag } from 'lucide-react';
import { BODY_OIL_GUIDE, BUSINESS_INFO, type Product } from '../data/catalog';
import {
  formatINR,
  getRoutineRecommendation,
  validateConsultationForm,
  type ConsultationFormValues,
  type SkinConcern,
  type SkinType,
} from '../utils/storeLogic';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesPageProps {
  onAddMultipleToCart: (productIds: string[]) => void;
  onSelectProduct: (product: Product) => void;
}

const SKIN_TYPE_OPTIONS: { id: SkinType; label: string }[] = [
  { id: 'dry', label: 'Dry' },
  { id: 'oily', label: 'Oily' },
  { id: 'combination', label: 'Combination' },
  { id: 'sensitive', label: 'Sensitive' },
];

const CONCERN_OPTIONS: { id: SkinConcern; label: string }[] = [
  { id: 'dehydration', label: 'Dryness & Dehydration' },
  { id: 'dark-spots', label: 'Dark Spots & Uneven Tone' },
  { id: 'acne', label: 'Acne & Breakouts' },
  { id: 'dullness', label: 'Dullness & Daily Glow' },
];

const INITIAL_CONSULTATION: ConsultationFormValues = {
  fullName: '',
  email: '',
  phone: '',
  skinType: 'combination',
  concern: 'dullness',
  preferredDay: 'Wednesday',
  preferredTime: '11:00 AM',
  notes: '',
};

export function ServicesPage({
  onAddMultipleToCart,
  onSelectProduct,
}: ServicesPageProps) {
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType>('oily');
  const [selectedConcern, setSelectedConcern] = useState<SkinConcern>('acne');
  const [addedRoutineFeedback, setAddedRoutineFeedback] = useState(false);

  const [form, setForm] = useState<ConsultationFormValues>(INITIAL_CONSULTATION);
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultationFormValues, string>>>({});
  const [bookedConsultation, setBookedConsultation] = useState<ConsultationFormValues | null>(null);

  const recommendation = getRoutineRecommendation(selectedSkinType, selectedConcern);

  const handleAddRoutine = () => {
    onAddMultipleToCart(recommendation.products.map((p) => p.id));
    setAddedRoutineFeedback(true);
    window.setTimeout(() => setAddedRoutineFeedback(false), 1800);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateConsultationForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setBookedConsultation(form);
    setForm(INITIAL_CONSULTATION);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-16 lg:space-y-20">
      {/* Page Intro */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#8C6726]">
          Skincare Services <span aria-hidden="true">·</span> Jaipur Studio & Online
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#342D26]">
          Skincare Consultation & Product Recommendations
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#61564A]">
          Build a gentle, chemical-free routine matched to your skin type, or reserve a
          complimentary 20-minute consultation with our Jaipur botanical skincare specialists.
        </p>
      </div>

      {/* Section 1: Interactive Routine Recommender */}
      <section
        aria-labelledby="routine-finder-heading"
        className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#FFFCF4] border border-[#342D26]/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#8C6726]">01. Interactive Guide</p>
              <h2
                id="routine-finder-heading"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#342D26]"
              >
                Personalized Product Recommendation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#61564A]">
                Select your skin type and primary focus to see which NatureGlow Organics products
                work best together.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-[#342D26]">Your Skin Type</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {SKIN_TYPE_OPTIONS.map((option) => {
                  const active = selectedSkinType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSkinType(option.id)}
                      className={`px-4 py-2.5 min-h-[42px] rounded-md text-sm font-medium border transition-colors text-left cursor-pointer ${
                        active
                          ? 'bg-[#245C40] text-[#FFF8E9] border-[#245C40]'
                          : 'bg-[#FFF8E9] text-[#342D26] border-[#342D26]/15 hover:border-[#245C40]/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-[#342D26]">Primary Skincare Goal</p>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5">
                {CONCERN_OPTIONS.map((option) => {
                  const active = selectedConcern === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedConcern(option.id)}
                      className={`px-4 py-2.5 min-h-[42px] rounded-md text-sm font-medium border transition-colors text-left cursor-pointer ${
                        active
                          ? 'bg-[#245C40] text-[#FFF8E9] border-[#245C40]'
                          : 'bg-[#FFF8E9] text-[#342D26] border-[#342D26]/15 hover:border-[#245C40]/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recommendation Result */}
          <div className="lg:col-span-7 lg:pl-8 lg:border-l border-[#342D26]/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#245C40]">Recommended Routine</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#342D26]">
                {recommendation.headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#61564A]">
                {recommendation.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recommendation.products.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="group text-left bg-[#FFF8E9] rounded-xl overflow-hidden hover:bg-[#F6ECD8] transition-colors cursor-pointer"
                  >
                    <div className="aspect-[4/3] bg-[#F6ECD8] overflow-hidden">
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        title={product.name}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    </div>
                    <div className="p-3.5">
                      <p className="font-display text-sm font-semibold text-[#342D26]">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#245C40] tabular-nums">
                        {formatINR(product.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#342D26]/10">
                <h4 className="text-sm font-semibold text-[#342D26]">Daily Application Order</h4>
                <ol className="mt-2.5 space-y-2 text-sm text-[#61564A] list-decimal list-inside">
                  {recommendation.ritualSteps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#342D26]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#61564A]">
                  Complete {recommendation.products.length}-product ritual
                </p>
                <p className="text-xl font-semibold text-[#245C40] tabular-nums">
                  {formatINR(recommendation.totalPrice)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddRoutine}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  addedRoutineFeedback
                    ? 'bg-[#8C6726] text-[#FFF8E9]'
                    : 'bg-[#245C40] text-[#FFF8E9] hover:bg-[#1B4731]'
                }`}
              >
                {addedRoutineFeedback ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Routine Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add Routine to Bag</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Book Personal Consultation */}
      <section
        aria-labelledby="consultation-booking-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#8C6726]">02. Personal Guidance</p>
          <h2
            id="consultation-booking-heading"
            className="mt-1.5 font-display text-3xl font-semibold text-[#342D26]"
          >
            Book a Skincare Consultation
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#61564A]">
            Speak one-on-one with our botanical skincare advisor—in person at our MI Road studio in
            Jaipur or over a scheduled phone call—for personalized ingredient advice.
          </p>

          <dl className="mt-6 pt-6 border-t border-[#342D26]/10 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#61564A]">Consultation Fee</dt>
              <dd className="font-medium text-[#245C40]">Complimentary</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#61564A]">Session Duration</dt>
              <dd className="font-medium text-[#342D26] tabular-nums">20 Minutes</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#61564A]">Available Hours</dt>
              <dd className="font-medium text-[#342D26]">{BUSINESS_INFO.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#FFFCF4] border border-[#342D26]/10">
          {bookedConsultation ? (
            <div className="py-6">
              <CheckCircle2
                className="w-10 h-10 text-[#245C40] stroke-[1.5]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#342D26]">
                Consultation Request Received
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#61564A]">
                Thank you, {bookedConsultation.fullName}. Our Jaipur skincare advisor has reserved a
                provisional slot on <strong>{bookedConsultation.preferredDay}</strong> at{' '}
                <strong>{bookedConsultation.preferredTime}</strong> and will confirm via{' '}
                {bookedConsultation.phone}.
              </p>
              <button
                type="button"
                onClick={() => setBookedConsultation(null)}
                className="mt-6 px-5 py-2.5 min-h-[42px] rounded-md border border-[#245C40] text-sm font-medium text-[#245C40] hover:bg-[#245C40] hover:text-[#FFF8E9] transition-colors cursor-pointer"
              >
                Book Another Session
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-name" className="block text-sm font-medium text-[#342D26]">
                    Full Name
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Riya Verma"
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-email" className="block text-sm font-medium text-[#342D26]">
                    Email Address
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="riya@example.com"
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-phone" className="block text-sm font-medium text-[#342D26]">
                    Phone Number
                  </label>
                  <input
                    id="consult-phone"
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
                    htmlFor="consult-skin-type"
                    className="block text-sm font-medium text-[#342D26]"
                  >
                    Skin Type
                  </label>
                  <select
                    id="consult-skin-type"
                    value={form.skinType}
                    onChange={(e) => setForm({ ...form, skinType: e.target.value as SkinType })}
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                  >
                    {SKIN_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-day" className="block text-sm font-medium text-[#342D26]">
                    Preferred Day
                  </label>
                  <select
                    id="consult-day"
                    value={form.preferredDay}
                    onChange={(e) => setForm({ ...form, preferredDay: e.target.value })}
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                  >
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(
                      (day) => (
                        <option key={day} value={day}>
                          {day}
                        </option>
                      )
                    )}
                  </select>
                  {errors.preferredDay && (
                    <p className="mt-1 text-xs text-red-700">{errors.preferredDay}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="consult-time" className="block text-sm font-medium text-[#342D26]">
                    Preferred Time
                  </label>
                  <select
                    id="consult-time"
                    value={form.preferredTime}
                    onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                  >
                    {['10:30 AM', '11:00 AM', '12:30 PM', '3:00 PM', '4:30 PM', '6:00 PM'].map(
                      (slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="consult-notes" className="block text-sm font-medium text-[#342D26]">
                  Skin Concerns or Questions (Optional)
                </label>
                <textarea
                  id="consult-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Share any sensitivities, current products, or skin goals..."
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFF8E9] border border-[#342D26]/20 text-sm text-[#342D26]"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 min-h-[44px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors cursor-pointer"
              >
                Request Consultation
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Section 3: Botanical Body Oil & Layering Education Guide */}
      <section className="pt-14 border-t border-[#342D26]/10">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#8C6726]">03. Botanical Education</p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#342D26]">
            What Are Body Oils & How to Use Them in Your Ritual
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#61564A]">{BODY_OIL_GUIDE.summary}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 p-6 rounded-xl bg-[#F6ECD8] border border-[#342D26]/10">
            <h3 className="font-display text-xl font-semibold text-[#342D26]">How to Apply</h3>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#342D26]/90 list-decimal list-inside">
              {BODY_OIL_GUIDE.howToUse.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BODY_OIL_GUIDE.benefits.map((benefit) => (
              <div
                key={benefit.number}
                className="pb-5 border-b border-[#342D26]/10"
              >
                <p className="text-xs font-medium text-[#8C6726] tabular-nums">{benefit.number}.</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#342D26]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#61564A]">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
