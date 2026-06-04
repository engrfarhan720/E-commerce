
export default function QuoteForm() {
  return (
    <section className="relative rounded-lg overflow-hidden bg-linea-to-r from-blue-600 to-cyan-500 p-8 flex flex-col lg:flex-row justify-between items-center gap-8">
      {/* Text Info */}
      <div className="text-white max-w-110">
        <h2 className="text-2xl md:text-3xl font-bold leading-tight">An easy way to send requests to all suppliers</h2>
        <p className="mt-4 text-sm text-blue-50 opacity-90">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
        </p>
      </div>

      {/* Request Form Card */}
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-120">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Send quote to suppliers</h3>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="text" 
            placeholder="What item do you need?" 
            className="w-full border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-blue-500"
          />
          <textarea 
            placeholder="Type more details" 
            rows="3"
            className="w-full border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-blue-500"
          />
          <div className="flex gap-3">
            <input 
              type="number" 
              placeholder="Quantity" 
              className="flex-1 border border-gray-300 rounded-md p-2 text-sm outline-none focus:border-blue-500"
            />
            <select className="border border-gray-300 rounded-md p-2 text-sm bg-white text-gray-600 outline-none">
              <option>Pcs</option>
              <option>Litres</option>
              <option>Kg</option>
            </select>
          </div>
          <button className="w-full bg-blue-600 text-white font-medium text-sm py-2 rounded-md hover:bg-blue-700 transition">
            Send inquiry
          </button>
        </form>
      </div>
    </section>
  );
}