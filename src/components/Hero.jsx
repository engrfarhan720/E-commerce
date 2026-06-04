
export default function Hero() {
  const categories = [
    "Automobiles", "Clothes and wear", "Home interiors", "Computer and tech",
    "Tools, equipments", "Sports and outdoor", "Animal and pets", "Machinery tools", "More category"
  ];

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Left Sidebar Menu */}
      <div className="hidden md:block col-span-1">
        <ul className="space-y-1">
          {categories.map((cat, i) => (
            <li 
              key={i} 
              className={`px-3 py-2 rounded-md text-sm cursor-pointer transition ${i === 0 ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      {/* Center Main Banner */}
      <div className="col-span-1 md:col-span-2 relative bg-[#E3F2F1] rounded-lg p-8 flex flex-col justify-center min-h-90 overflow-hidden">
        <div className="z-10 max-w-55">
          <p className="text-xl text-gray-800">Latest trending</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-6">Electronic items</h2>
          <button className="bg-white text-gray-800 px-4 py-2 rounded-md font-medium text-sm shadow hover:bg-gray-50 transition">
            Learn more
          </button>
        </div>
        {/* Placeholder styling for headset image arrangement */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1/2 h-full flex items-center justify-center text-8xl grayscale opacity-80">
          🎧
        </div>
      </div>

      {/* Right Side Cards */}
      <div className="col-span-1 flex flex-col gap-3">
        {/* User Card */}
        <div className="bg-[#E3F0FF] p-4 rounded-lg flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-blue-200 flex items-center justify-center text-xl">👤</div>
            <p className="text-sm text-gray-700 leading-tight">Hi, user <br/><span className="text-xs text-gray-500">let's get started</span></p>
          </div>
          <button className="w-full bg-blue-600 text-white text-sm py-2 rounded-md font-medium hover:bg-blue-700 transition">Join now</button>
          <button className="w-full bg-white text-blue-600 text-sm py-2 rounded-md font-medium border border-gray-200 hover:bg-gray-50 transition">Log in</button>
        </div>
        {/* Voucher Promo 1 */}
        <div className="bg-[#F38332] p-4 rounded-lg text-white text-sm flex flex-col justify-center flex-1 min-h-23.75">
          <p className="max-w-35">Get US $10 off with a new supplier</p>
        </div>
        {/* Voucher Promo 2 */}
        <div className="bg-[#55BDB3] p-4 rounded-lg text-white text-sm flex flex-col justify-center flex-1 min-h-23.75">
          <p className="max-w-35">Send quotes with supplier preferences</p>
        </div>
      </div>
    </section>
  );
}