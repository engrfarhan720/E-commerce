
export default function Suppliers() {
  const locations = [
    { flag: "🇦🇪", name: "Arabic Emirates", url: "shopname.ae" },
    { flag: "🇦🇺", name: "Australia", url: "shopname.au" },
    { flag: "🇺🇸", name: "United States", url: "shopname.com" },
    { flag: "🇷🇺", name: "Russia", url: "shopname.ru" },
    { flag: "🇮🇹", name: "Italy", url: "shopname.it" },
    { flag: "🇩🇰", name: "Denmark", url: "shopname.dk" },
    { flag: "🇫🇷", name: "France", url: "shopname.fr" },
    { flag: "🇦🇪", name: "Arabic Emirates", url: "shopname.ae" },
    { flag: "🇨🇳", name: "China", url: "shopname.co.ch" },
    { flag: "🇬🇧", name: "Great Britain", url: "shopname.co.uk" },
  ];

  return (
    <section>
      <h3 className="text-xl font-bold text-gray-900 mb-5">Suppliers by region</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-4 gap-x-6">
        {locations.map((loc, i) => (
          <div key={i} className="flex items-center gap-3 cursor-pointer group">
            <span className="text-2xl">{loc.flag}</span>
            <div>
              <p className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition">{loc.name}</p>
              <p className="text-xs text-gray-400">{loc.url}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}