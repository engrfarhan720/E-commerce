
export default function Recommended() {
  const items = [
    { price: "$10.30", desc: "T-shirts with multiple colors, for men", icon: "👕" },
    { price: "$10.30", desc: "Jeans shorts for men blue color", icon: "🩳" },
    { price: "$12.50", desc: "Brown winter coat medium size", icon: "🧥" },
    { price: "$34.00", desc: "Jeans bag for travel for men", icon: "💼" },
    { price: "$99.00", desc: "Leather wallet premium", icon: "👛" },
    { price: "$9.99", desc: "Canon camera black, 100x zoom", icon: "📷" },
    { price: "$8.99", desc: "Headset for gaming with mic", icon: "🎧" },
    { price: "$10.30", desc: "Smartwatch silver color modern", icon: "⌚" },
    { price: "$10.30", desc: "Blue wallet for men leather material", icon: "👛" },
    { price: "$80.95", desc: "Jeans bag for travel for men", icon: "🎒" },
  ];

  return (
    <section>
      <h3 className="text-xl font-bold text-gray-900 mb-5">Recommended items</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {items.map((item, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col justify-between hover:shadow-md transition cursor-pointer">
            <div className="bg-gray-50 rounded-md w-full h-35 flex items-center justify-center text-5xl mb-3">
              {item.icon}
            </div>
            <div>
              <p className="font-bold text-gray-900 text-base">{item.price}</p>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-snug">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}