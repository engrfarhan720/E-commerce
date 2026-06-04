
export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="max-w-300 mx-auto px-4 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-bold text-blue-600">
          <span className="p-2 bg-blue-100 rounded-md text-blue-600">🛒</span>
          <span>Brand</span>
        </div>

        {/* Search Bar */}
        <div className="flex flex-1 max-w-150 border-2 border-blue-600 rounded-lg overflow-hidden">
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full px-4 py-2 outline-none text-sm text-gray-700"
          />
          <select className="border-l border-gray-200 bg-gray-50 px-3 text-sm text-gray-600 outline-none hidden md:block">
            <option>All category</option>
          </select>
          <button className="bg-blue-600 text-white px-6 py-2 text-sm font-medium hover:bg-blue-700 transition">
            Search
          </button>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-6 text-gray-500 text-xs text-center">
          <div className="cursor-pointer hover:text-blue-600">
            <p className="text-base">👤</p>
            <p className="hidden sm:block mt-1">Profile</p>
          </div>
          <div className="cursor-pointer hover:text-blue-600">
            <p className="text-base">💬</p>
            <p className="hidden sm:block mt-1">Message</p>
          </div>
          <div className="cursor-pointer hover:text-blue-600">
            <p className="text-base">🧡</p>
            <p className="hidden sm:block mt-1">Orders</p>
          </div>
          <div className="cursor-pointer hover:text-blue-600">
            <p className="text-base">🛒</p>
            <p className="hidden sm:block mt-1">My cart</p>
          </div>
        </div>
      </div>

      {/* Navigation Sub-bar */}
      <div className="border-t border-gray-100 hidden md:block">
        <div className="max-w-300 mx-auto px-4 py-3 flex items-center justify-between text-sm font-medium text-gray-700">
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 hover:text-blue-600">
              <span>☰</span> All category
            </button>
            <a href="#" className="hover:text-blue-600">Hot offers</a>
            <a href="#" className="hover:text-blue-600">Gift boxes</a>
            <a href="#" className="hover:text-blue-600">Projects</a>
            <a href="#" className="hover:text-blue-600">Menu item</a>
            <a href="#" className="hover:text-blue-600">Help</a>
          </div>
          <div className="flex items-center gap-4">
            <span className="cursor-pointer">English, USD ▼</span>
            <span className="cursor-pointer">Ship to 🇩🇪 ▼</span>
          </div>
        </div>
      </div>
    </header>
  );
}