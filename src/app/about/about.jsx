import Link from "next/link";

const stats = [
  { value: "20+", label: "Years cooking" },
  { value: "40+", label: "Unique dishes" },
  { value: "4.8", label: "Star rating" },
];

const values = [
  {
    icon: "🔥",
    title: "Authentic Flavours",
    desc: "Every spice blend follows recipes passed down through three generations in Kabul.",
  },
  {
    icon: "🌿",
    title: "Fresh Every Day",
    desc: "Ingredients sourced daily from Lahore's best markets — nothing frozen, nothing artificial.",
  },
  {
    icon: "🤝",
    title: "Dastarkhan Tradition",
    desc: "Dastarkhan means a shared table. We cook as if every guest is family arriving home.",
  },
];

function Hero() {
  return (
    <section className="relative pt-36 pb-20 px-6 md:px-12 text-center overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
        From Afghanistan
      </span>
      <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
        The Chef&apos;s Story
      </h1>
      <p className="text-zinc-400 text-lg max-w-md mx-auto">
        A journey from the mountains of Afghanistan to the heart of Lahore.
      </p>
    </section>
  );
}

function ChefStory() {
  return (
    <section className="px-6 md:px-12 pb-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">

        <div className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 min-h-[360px] flex items-center justify-center">
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-orange-500/40 rounded-tl-2xl" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-orange-500/40 rounded-br-2xl" />
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 to-transparent" />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="text-8xl">👨‍🍳</div>
            <div className="text-center px-6">
              <p className="text-white font-semibold text-lg">Chef Rahmat Ullah</p>
              <p className="text-zinc-500 text-sm mt-1">Head Chef & Founder</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-zinc-900 to-transparent" />
        </div>

        <div className="rounded-2xl bg-zinc-900 border border-white/5 p-8 flex flex-col justify-between gap-6">
          <span className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20">
            🇦🇫 From Afghanistan
          </span>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-snug">
              Chef Rahmat Ullah
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed mb-4">
              Born in Kabul, Chef Rahmat learned the art of Afghan cooking from
              his mother — slow-braised meats, hand-ground spices, and the warmth
              of a dastarkhan spread wide for guests.
            </p>
            <p className="text-zinc-400 text-base leading-relaxed mb-4">
              He moved to Lahore in 2005, blending Afghan flavours with
              Pakistan&apos;s rich spice traditions. The result? A cuisine that
              feels both familiar and entirely new.
            </p>
            <p className="text-zinc-400 text-base leading-relaxed">
              His Chapli Kabab recipe has won hearts across the country — a
              dish that carries two nations in every bite.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-extrabold text-orange-500">{value}</p>
                <p className="text-xs text-zinc-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function WhySpecial() {
  return (
    <section className="px-6 md:px-12 py-20 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 text-center">
          <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase">
            Why choose us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            What makes us different
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {values.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl bg-zinc-900 border border-white/5 p-6 hover:border-orange-500/30 transition-colors duration-300"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-orange-400 transition-colors">
                {title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="px-6 md:px-12 py-20">
      <div className="max-w-5xl mx-auto relative rounded-2xl overflow-hidden bg-zinc-900 border border-orange-500/20 p-10 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none" />
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 relative z-10">
          Taste the story yourself
        </h2>
        <p className="text-zinc-400 mb-8 relative z-10">
          Every dish on our menu carries a piece of Chef Rahmat&apos;s journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
          <Link
            href="/menu"
            className="px-8 py-3 rounded-full font-semibold bg-orange-500 text-black hover:bg-orange-400 transition-colors"
          >
            Explore Our Menu
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 rounded-full font-semibold border border-white/10 text-white hover:border-orange-500/50 hover:text-orange-400 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Hero />
      <ChefStory />
      <WhySpecial />
      <CTA />
    </main>
  );
}