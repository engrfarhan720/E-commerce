
export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      {/* Newsletter Signup Module */}
      <div className="bg-gray-100 py-10 text-center px-4">
        <h3 className="text-lg font-bold text-gray-900">Subscribe on our newsletter</h3>
        <p className="text-gray-500 text-sm mt-1 mb-6">Get daily news on upcoming offers from many suppliers all over the world</p>
        <form className="flex max-w-100 mx-auto gap-2" onSubmit={(e)=>e.preventDefault()}>
          <input 
            type="email" 
            placeholder="✉ Email" 
            className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm outline-none focus:border-blue-500"
          />
          <button className="bg-blue-600 text-white font-medium text-sm px-5 py-2 rounded-md hover:bg-blue-700 transition">
            Subscribe
          </button>
        </form>
      </div>

      {/* Main Footer Links Block */}
      <div className="max-w-300 mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-6 gap-8 text-sm">
        {/* Brand Profile Columns */}
        <div className="col-span-2 space-y-4">
          <div className="flex items-center gap-2 text-xl font-bold text-blue-600">
            <span className="p-1 bg-blue-100 rounded text-base">🛒</span>
            <span>Brand</span>
          </div>
          <p className="text-gray-500 leading-relaxed text-xs max-w-60">
            Best information about the company gies here but now lorem ipsum is
          </p>
          <div className="flex gap-3 text-lg text-gray-400">
            <span className="cursor-pointer hover:text-blue-600">🔵</span>
            <span className="cursor-pointer hover:text-blue-400">🕊️</span>
            <span className="cursor-pointer hover:text-blue-700">💼</span>
            <span className="cursor-pointer hover:text-red-600">📸</span>
          </div>
        </div>

        {/* Link Columns */}
        {['About', 'Partnership', 'Information', 'For users'].map((title, idx) => (
          <div key={idx} className="col-span-1 space-y-2">
            <h4 className="font-semibold text-gray-900 mb-3">{title}</h4>
            <ul className="space-y-2 text-gray-500 text-xs">
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">Find store</a></li>
              <li><a href="#" className="hover:underline">Categories</a></li>
              <li><a href="#" className="hover:underline">Blogs</a></li>
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Legal bar */}
      <div className="bg-gray-100 border-t border-gray-200 py-4 text-xs text-gray-500">
        <div className="max-w-300 mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2023 Ecommerce.</p>
          <div className="flex items-center gap-2 cursor-pointer">
            <span>🇺🇸 English ▼</span>
          </div>
        </div>
      </div>
    </footer>
  );
}