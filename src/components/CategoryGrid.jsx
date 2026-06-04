
export function CategoryGrid({ title, bannerBg, bannerText, subItems }) {
  return (
    <section className="bg-white border border-gray-200 rounded-lg flex flex-col md:flex-row overflow-hidden">
      {/* Side Featured Category Banner */}
      <div className={`p-6 md:w-70 flex flex-col justify-between items-start min-h-50 bg-cover bg-center`} style={{ backgroundColor: bannerBg }}>
        <div className="max-w-37.5">
          <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
          <button className="bg-white text-gray-800 text-xs font-semibold px-4 py-2 rounded shadow hover:bg-gray-50 transition">
            Source now
          </button>
        </div>
        {/* Placeholder image representation for layouts */}
        <div className="text-6xl self-end mt-4 opacity-30">{bannerText}</div>
      </div>

      {/* Grid items */}
      <div className="grid grid-cols-2 sm:grid-cols-4 flex-1 divide-x divide-y divide-gray-100">
        {subItems.map((item, i) => (
          <div key={i} className="p-4 flex justify-between items-start bg-white hover:shadow-sm transition cursor-pointer">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-gray-800">{item.name}</span>
              <span className="text-xs text-gray-400">From <br/>USD {item.price}</span>
            </div>
            <span className="text-3xl ml-2">{item.icon}</span>
          </div>
        ))}
      </div>
    </section>
  );
}