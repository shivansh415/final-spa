'use client';

import { useState, useEffect } from 'react';

const services = [
  'Swedish Massage',
  'Royal Balinese',
  'Couple Spa',
  'Deep Tissue Massage',
  'Thai Massage',
  'Aromatherapy Massage',
  'Hot Stone Therapy',
  'Four-Hand Massage',
];

const faqs = [
  {
    question: 'Do I need to book in advance?',
    answer:
      'We recommend booking in advance, especially for weekends and couple spa sessions. Walk-ins are welcome based on availability, but pre-booking guarantees your preferred time slot.',
  },
  {
    question: 'What should I wear to the spa?',
    answer:
      'You don\'t need to bring anything special. We provide fresh, disposable garments, plush towels, and spa slippers for every guest. Just come as you are!',
  },
  {
    question:    'Is parking available?',
    answer:
      'Yes, we offer free, secure parking at Samiksh Landmark, Choithram Circle. Our reception team can guide you to the parking area when you arrive.',
  },
  {
    question: 'Can I cancel or reschedule my booking?',
    answer:
      'Absolutely. We offer free cancellation and rescheduling up to 2 hours before your appointment. Simply call us or send a WhatsApp message.',
  },
  {
    question: 'Are your therapists certified?',
    answer:
      'Yes, all our therapists hold internationally recognised certifications and undergo continuous training. They have a minimum of 5 years of professional experience.',
  },
  {
    question:    'Do you offer home service?',
    answer:
      'Currently, we offer in-spa services only to ensure the highest quality and ambiance at our Choithram Circle location. Home visit services are launching soon — stay tuned!',
  },
];

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  // Check if spa is currently open (10:30 AM – 11:30 PM IST)
  useEffect(() => {
    const checkOpen = () => {
      const now = new Date();
      const istTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
      const hours = istTime.getHours();
      const minutes = istTime.getMinutes();
      const totalMinutes = hours * 60 + minutes;
      // 10:30 AM = 630 min, 11:30 PM = 1410 min
      setIsOpen(totalMinutes >= 630 && totalMinutes < 1410);
    };
    checkOpen();
    const interval = setInterval(checkOpen, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message with form details
    const lines = [
      `Hi! I'd like to book a spa session.`,
      ``,
      `*Name:* ${formData.name}`,
      `*Phone:* ${formData.phone}`,
      formData.email ? `*Email:* ${formData.email}` : '',
      `*Treatment:* ${formData.service}`,
      `*Date:* ${formData.date}`,
      `*Time:* ${formData.time}`,
      formData.message ? `*Special Requests:* ${formData.message}` : '',
    ].filter(Boolean).join('\n');
    const waUrl = `https://wa.me/919755500377?text=${encodeURIComponent(lines)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#F5EDE0] pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#C9A96E] mb-4">
            ✦ Get In Touch
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2416] mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Book Your Session
          </h1>
          <p className="text-lg text-[#6B5C48] max-w-2xl mx-auto">
            Ready to experience pure bliss? Book online, call us, or send a
            WhatsApp message — whatever works best for you.
          </p>
        </div>
      </section>

      {/* Booking Form + Contact Info */}
      <section className="bg-[#FAF6F0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-lg p-8 sm:p-10 border border-[#E0D5C5]/50">
                <h2
                  className="text-2xl font-bold text-[#2C2416] mb-6"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Online Booking Form
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-[#7A9E87]/15 border border-[#7A9E87]/30 rounded-xl text-[#2C2416]">
                    <p className="font-semibold">
                      ✅ Thank you for your booking request!
                    </p>
                    <p className="text-sm text-[#6B5C48] mt-1">
                      Our team will confirm your appointment within 30 minutes
                      via WhatsApp or phone call.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[#2C2416] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-[#E0D5C5] bg-[#FAF6F0] text-[#2C2416] placeholder:text-[#6B5C48]/50 focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/50 focus:border-[#C9A96E] transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#2C2416] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 97555 00377"
                        className="w-full px-4 py-3 rounded-xl border border-[#E0D5C5] bg-[#FAF6F0] text-[#2C2416] placeholder:text-[#6B5C48]/50 focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/50 focus:border-[#C9A96E] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#2C2416] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-[#E0D5C5] bg-[#FAF6F0] text-[#2C2416] placeholder:text-[#6B5C48]/50 focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/50 focus:border-[#C9A96E] transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-[#2C2416] mb-1.5"
                    >
                      Select Treatment *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-[#E0D5C5] bg-[#FAF6F0] text-[#2C2416] focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/50 focus:border-[#C9A96E] transition-all appearance-none"
                    >
                      <option value="">Choose a treatment...</option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="date"
                        className="block text-sm font-medium text-[#2C2416] mb-1.5"
                      >
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[#E0D5C5] bg-[#FAF6F0] text-[#2C2416] focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/50 focus:border-[#C9A96E] transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="time"
                        className="block text-sm font-medium text-[#2C2416] mb-1.5"
                      >
                        Preferred Time *
                      </label>
                      <input
                        type="time"
                        id="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-[#E0D5C5] bg-[#FAF6F0] text-[#2C2416] focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/50 focus:border-[#C9A96E] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#2C2416] mb-1.5"
                    >
                      Special Requests
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Any preferences, allergies, or special requests..."
                      className="w-full px-4 py-3 rounded-xl border border-[#E0D5C5] bg-[#FAF6F0] text-[#2C2416] placeholder:text-[#6B5C48]/50 focus:outline-none focus:ring-2 focus:ring-[#C9A96E]/50 focus:border-[#C9A96E] transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#C9A96E] text-white font-semibold py-4 rounded-full hover:bg-[#A07850] transition-all duration-300 hover:shadow-lg hover:shadow-[#C9A96E]/25 active:scale-[0.98] text-center block cursor-pointer"
                    aria-label="Submit booking request via WhatsApp"
                  >
                    Book Your Session →
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Cards */}
              <div className="bg-white rounded-3xl shadow-lg p-8 border border-[#E0D5C5]/50 space-y-6">
                <h3
                  className="text-xl font-bold text-[#2C2416]"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Quick Contact
                </h3>

                <a
                  href="tel:+919755500377"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#FAF6F0] hover:bg-[#F5EDE0] transition-colors group"
                  aria-label="Call Spa Vibes"
                >
                  <div className="w-12 h-12 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-xl group-hover:bg-[#C9A96E]/25 transition-colors">
                    📞
                  </div>
                  <div>
                    <p className="font-semibold text-[#2C2416] text-sm">
                      Call Us
                    </p>
                    <p className="text-[#C9A96E] font-medium">
                      +91 97555-00377
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20a%20spa%20session"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#FAF6F0] hover:bg-[#F5EDE0] transition-colors group"
                  aria-label="Chat on WhatsApp"
                >
                  <div className="w-12 h-12 rounded-full bg-[#25D366]/15 flex items-center justify-center text-xl group-hover:bg-[#25D366]/25 transition-colors">
                    💬
                  </div>
                  <div>
                    <p className="font-semibold text-[#2C2416] text-sm">
                      WhatsApp
                    </p>
                    <p className="text-[#25D366] font-medium">Quick Booking</p>
                  </div>
                </a>

                <a
                  href="mailto:hello@spavibe.in"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#FAF6F0] hover:bg-[#F5EDE0] transition-colors group"
                  aria-label="Email Spa Vibes"
                >
                  <div className="w-12 h-12 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-xl group-hover:bg-[#C9A96E]/25 transition-colors">
                    ✉️
                  </div>
                  <div>
                    <p className="font-semibold text-[#2C2416] text-sm">
                      Email
                    </p>
                    <p className="text-[#C9A96E] font-medium">
                      hello@spavibe.in
                    </p>
                  </div>
                </a>
              </div>

              {/* Address & Hours */}
              <div className="bg-[#2C2416] rounded-3xl shadow-lg p-8 text-[#E0D5C5] space-y-5">
                <h3
                  className="text-xl font-bold text-[#FAF6F0]"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Visit Us
                </h3>

                <div>
                  <p className="text-[#C9A96E] text-sm font-medium mb-1">
                    Address
                  </p>
                  <p className="text-sm leading-relaxed">
                    Ground Floor, Samiksh Landmark,
                    <br />
                    Choithram Circle, G-01, Pipliya Pala Main Rd,
                    <br />
                    Choithram Mandi, Indore, MP 452012
                  </p>
                </div>

                <div>
                  <p className="text-[#C9A96E] text-sm font-medium mb-1">
                    Opening Hours
                  </p>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>Mon – Sun</span>
                      <span className="text-[#FAF6F0]">10:30 AM – 11:30 PM</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex items-center gap-2 text-sm">
                    {isOpen === null ? (
                      <span className="text-[#E0D5C5]">Checking…</span>
                    ) : isOpen ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-[#7A9E87] animate-pulse" />
                        <span className="text-[#7A9E87]">Open Now</span>
                      </>
                    ) : (
                      <>
                        <span className="w-2 h-2 rounded-full bg-red-400" />
                        <span className="text-red-400">Closed Now</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-3xl overflow-hidden shadow-lg h-[250px] bg-[#E0D5C5] relative">
                <a
                  href="https://maps.app.goo.gl/EaMDqZwF3dMUYwPr7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full bg-[#2C2416] rounded-3xl overflow-hidden relative group"
                  aria-label="View Spa Vibes on Google Maps"
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.0!2d75.85!3d22.71!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQyJzMzLjYiTiA3NcKwNTEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Spa Vibes Indore location map"
                    className="pointer-events-none"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#2C2416]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-[#C9A96E] text-white px-4 py-2 rounded-full text-sm font-semibold">Open in Google Maps</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5EDE0] py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#C9A96E] mb-3">
              ✦ Common Questions
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#2C2416]"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-[#E0D5C5]/50 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-[#FAF6F0] transition-colors"
                  aria-expanded={openFaq === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="font-semibold text-[#2C2416] pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-[#C9A96E] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index
                      ? 'max-h-40 opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="px-5 pb-5 text-[#6B5C48] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
