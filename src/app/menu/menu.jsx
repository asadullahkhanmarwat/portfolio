"use client";

import { useState } from "react";

const menuData = {
  "Grills & Kababs": [
    { name: "Chapli Kabab", description: "Afghan-style spiced beef patty, pan-fried to perfection", price: 350, hot: true },
    { name: "Seekh Kabab", description: "Minced beef on skewer, grilled over coal", price: 320, hot: false },
    { name: "Boti Kabab", description: "Tender beef cubes marinated in yogurt & spices", price: 420, hot: false },
    { name: "Shami Kabab", description: "Soft lentil & beef patties with fresh herbs", price: 280, hot: false },
  ],
  "Main Course": [
    { name: "Chicken Karahi", description: "Tomato & spice gravy, cooked in a traditional wok", price: 950, hot: true },
    { name: "Mutton Nihari", description: "Slow-cooked overnight stew with bone marrow", price: 1100, hot: false },
    { name: "Kabuli Pulao", description: "Afghan rice with slow-cooked mutton & raisins", price: 750, hot: false },
    { name: "Dal Makhani", description: "Creamy black lentils simmered for 12 hours", price: 450, hot: false },
  ],
  "Breads & Sides": [
    { name: "Tandoori Naan", description: "Freshly baked in clay oven, brushed with butter", price: 80, hot: false },
    { name: "Roghni Naan", description: "Sesame-topped soft bread from the tandoor", price: 100, hot: false },
    { name: "Raita", description: "Chilled yogurt with cucumber & cumin", price: 120, hot: false },
  ],
  "Drinks": [
    { name: "Lassi (Sweet)", description: "Chilled blended yogurt drink with sugar & cardamom", price: 180, hot: false },
    { name: "Qehwa", description: "Afghan green tea with saffron & cardamom", price: 150, hot: false },
    { name: "Rooh Afza Sharbat", description: "Classic Pakistani rose syrup drink with milk", price: 130, hot: false },
  ],
};

const categories = Object.keys(menuData);

function MenuCard({ name, description, price, hot }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 hover:border-orange-500/40 transition-all duration-200 hover:bg-zinc-800/50">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-white font-semibold text-sm">{name}</span>
            {hot && (
              <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                HOT
              </span>
            )}
          </div>
          <p className="text-zinc-400 text-xs mt-1 leading-relaxed">{description}</p>
        </div>
        <div className="shrink-0 bg-orange-500 text-white font-bold px-3 py-1.5 rounded-lg text-sm whitespace-nowrap">
          Rs. {price}
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const activeDishes = menuData[activeCategory];

  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Our Menu</h1>
          <div className="inline-flex items-center gap-2 text-zinc-400 text-sm">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full inline-block"></span>
            Halal certified — fresh every day
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full inline-block"></span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                  : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeDishes.map((dish) => (
            <MenuCard key={dish.name} {...dish} />
          ))}
        </div>

      </div>
    </div>
  );
}