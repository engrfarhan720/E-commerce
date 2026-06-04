
export default function Services() {
  const services = [
    { title: "Source from Industry Hubs", icon: "🏭", badge: "🔍" },
    { title: "Customize Your Products", icon: "🎨", badge: "📦" },
    { title: "Fast, reliable shipping by ocean or air", icon: "✈️", badge: "🚀" },
    { title: "Product monitoring and inspection", icon: "🛡️", badge: "🛂" }
  ];

  return (
    <section>
      <h3 className="text-xl font-bold text-gray-900 mb-5">Our extra services</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((srv, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden relative group cursor-pointer shadow-sm">
            {/* Visual Cover Header placeholder */}
            <div className="bg-gray-100 h-30 flex items-center justify-center text-4xl group-hover:bg-gray-200 transition">
              {srv.icon}
            </div>
            {/* Icon Bubble Overlap */}
            <div className="absolute right-6 top-23.75 w-10 h-10 bg-blue-50 border-4 border-white rounded-full flex items-center justify-center text-sm shadow-sm">
              {srv.badge}
            </div>
            <div className="p-4 pr-14">
              <h4 className="font-medium text-sm text-gray-800 leading-snug">{srv.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}