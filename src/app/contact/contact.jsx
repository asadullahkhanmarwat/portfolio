// app/contact/page.jsx
"use client";

// ── CONTACT DATA ─────────────────────────────────────────────
const contactInfo = {
  address: { line1: "Gulberg III, Main Boulevard", line2: "Lahore, Pakistan" },
  hours:   { weekday: "Every day: 12pm – 12am", friday: "Friday: 2pm – 12am" },
  phone:   "+92 300 1234567",
  email:   "info@dastarkhan.pk",
};

// ── PAGE ─────────────────────────────────────────────────────
export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0f0e0c] text-white font-sans py-16 px-6">

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Visit Us</h1>
        <p className="text-white/40 text-sm">We'd love to see you</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">

        {/* LEFT: Address + Hours */}
        <div className="flex flex-col gap-4">
          <InfoCard>
            <CardIcon>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </CardIcon>
            <CardTitle>Address</CardTitle>
            <p className="text-white/55 text-sm leading-relaxed">
              {contactInfo.address.line1}<br />{contactInfo.address.line2}
            </p>
          </InfoCard>

          <InfoCard>
            <CardIcon>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </CardIcon>
            <CardTitle>Hours</CardTitle>
            <div className="flex flex-col gap-1">
              <p className="text-white/55 text-sm">{contactInfo.hours.weekday}</p>
              <p className="text-white/55 text-sm">{contactInfo.hours.friday}</p>
            </div>
          </InfoCard>
        </div>

        {/* RIGHT: Phone + Email + Map */}
        <div className="flex flex-col gap-4">
          <InfoCard>
            <CardIcon>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.36 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </CardIcon>
            <CardTitle>Phone</CardTitle>
            <a href={`tel:${contactInfo.phone}`} className="text-white/55 text-sm hover:text-[#ff6b35] transition-colors duration-200">
              {contactInfo.phone}
            </a>
          </InfoCard>

          <InfoCard>
            <CardIcon>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </CardIcon>
            <CardTitle>Email</CardTitle>
            <a href={`mailto:${contactInfo.email}`} className="text-white/55 text-sm hover:text-[#ff6b35] transition-colors duration-200">
              {contactInfo.email}
            </a>
          </InfoCard>

          {/* MAP PLACEHOLDER — replace with real <iframe> later */}
          <div className="bg-[#1c1a17] border border-white/8 rounded-xl min-h-[140px] flex items-center justify-center">
            <p className="text-white/20 text-sm">Google Map goes here</p>
          </div>
        </div>

      </div>
    </main>
  );
}

// ── SUB-COMPONENTS ────────────────────────────────────────────
function InfoCard({ children }) {
  return (
    <div className="bg-[#1c1a17] border border-white/8 rounded-xl p-5 flex flex-col gap-2">
      {children}
    </div>
  );
}

function CardIcon({ children }) {
  return <div className="text-[#ff6b35] w-4 h-4">{children}</div>;
}

function CardTitle({ children }) {
  return <h2 className="text-white font-semibold text-base">{children}</h2>;
}