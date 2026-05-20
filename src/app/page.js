"use client";
import Link from "next/link";

const specialties = [
  { id: 1, emoji: "🥩", nameEn: "Chapli Kabab", description: "Afghan-style beef patty", price: "Rs. 350" },
  { id: 2, emoji: "🍛", nameEn: "Chicken Karahi", description: "Tomato & spice gravy", price: "Rs. 950" },
  { id: 3, emoji: "🍚", nameEn: "Kabuli Pulao", description: "Afghan rice & meat", price: "Rs. 750" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0f0e0c] text-white font-sans">

      <section className="py-24 px-6 text-center">
        <p className="text-[#ff6b35] text-sm font-semibold tracking-widest uppercase mb-4">
          Authentic Pakistani Cuisine
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Where Every Bite<br />Tells a <span className="text-[#ff6b35]">Story</span>
        </h1>
        <p className="text-white/50 text-base max-w-xl mx-auto mb-10">
          Traditional recipes from Kabul to Karachi — cooked with love
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/menu" className="bg-white text-black font-semibold text-sm px-7 py-3 rounded-md hover:bg-white/90 transition-colors duration-200">
            Explore Menu
          </Link>
          <Link href="/about" className="border border-white/30 text-white font-semibold text-sm px-7 py-3 rounded-md hover:bg-white/5 transition-all duration-200">
            Our Story
          </Link>
        </div>
      </section>

      <section className="bg-[#141210] py-16 px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Our Specialties</h2>
          <p className="text-white/40 text-sm">Cooked fresh daily with hand-picked spices</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {specialties.map((dish) => (
            <SpecialtyCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

    </main>
  );
}

function SpecialtyCard({ dish }) {
  return (
    <article className="bg-[#1c1a17] border border-white/8 rounded-xl p-5 flex flex-col gap-3 hover:border-[#ff6b35]/40 transition-all duration-300">
      <div className="bg-[#252219] h-28 rounded-lg flex items-center justify-center text-4xl">
        {dish.emoji}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-white font-semibold text-base">{dish.nameEn}</h3>
        <p className="text-white/45 text-sm">{dish.description}</p>
        <p className="text-[#ff6b35] font-bold text-sm mt-1">{dish.price}</p>
      </div>
    </article>
  );
}