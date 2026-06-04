
export default function Deals() {
  const items = [
    { name: "Smart watches", discount: "-25%", img: "⌚" },
    { name: "Laptops", discount: "-15%", img: "💻" },
    { name: "GoPro cameras", discount: "-40%", img: "📷" },
    { name: "Headphones", discount: "-25%", img: "🎧" },
    { name: "Canon cameras", discount: "-25%", img: "📱" },
  ];

  return (
    <section className="bg-white border border-gray-200 rounded-lg flex flex-col md:flex-row overflow-hidden">
      {/* Countdown Timer Block */}
      <div className="p-6 border-b md:border-b-0 md:border-r border-gray-200 flex flex-col justify-between min-w-60">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Deals and offers</h3>
          <p className="text-gray-500 text-sm">Hygiene equipments</p>
        </div>
        {/* Countdown Blocks */}
        <div className="flex gap-2 mt-4 md:mt-0">
          {[
            { value: "04", label: "Days" },
            { value: "13", label: "Hour" },
            { value: "34", label: "Min" },
            { value: "56", label: "Sec" }
          ].map((t, idx) => (
            <div key={idx} className="bg-gray-800 text-white rounded px-2 py-1 text-center min-w-11.25">
              <p className="text-sm font-bold">{t.value}</p>
              <p className="text-[10px] text-gray-400">{t.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Items Slider/Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:flex flex-1 divide-x divide-y md:divide-y-0 divide-gray-100">
        {items.map((item, i) => (
          <div key={i} className="flex-1 p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-sm transition">
            <span className="text-5xl my-4">{item.img}</span>
            <p className="text-sm text-gray-700 mt-2">{item.name}</p>
            <span className="mt-2 inline-block bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
              {item.discount}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}