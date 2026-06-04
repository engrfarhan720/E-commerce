import Header from './components/Header';
import Hero from './components/Hero';
import Deals from './components/Deals';
import { CategoryGrid } from './components/CategoryGrid';
import QuoteForm from './components/QuoteForm';
import Recommended from './components/Recommended';
import Services from './components/Services';
import Suppliers from './components/Suppliers';
import Footer from './components/Footer';

function App() {
  // Mock Data Mock-ups mapping mock categories layout values matching target mock image
  const homeAndOutdoorItems = [
    { name: "Soft chairs", price: "10", icon: "🪑" },
    { name: "Sofa & chair", price: "10", icon: "🛋️" },
    { name: "Kitchen dishes", price: "10", icon: "🍽️" },
    { name: "Smart watches", price: "10", icon: "⌚" },
    { name: "Kitchen mixer", price: "100", icon: "🥣" },
    { name: "Blenders", price: "39", icon: "🥤" },
    { name: "Home appliance", price: "19", icon: "🧺" },
    { name: "Coffee maker", price: "10", icon: "☕" },
  ];

  const electronicsItems = [
    { name: "Smart watches", price: "19", icon: "⌚" },
    { name: "Cameras", price: "89", icon: "📷" },
    { name: "Headphones", price: "10", icon: "🎧" },
    { name: "Smart watches", price: "90", icon: "⌚" },
    { name: "Gaming set", price: "35", icon: "🕹️" },
    { name: "Laptops & PC", price: "340", icon: "💻" },
    { name: "Smartphones", price: "19", icon: "📱" },
    { name: "Electric kettle", price: "240", icon: "🫖" },
  ];

  return (
    <div className="bg-[#F7F7F7] min-h-screen text-gray-800 antialiased font-sans">
      <Header />
      
      <main className="max-w-300 mx-auto px-4 py-6 flex flex-col gap-6">
        <Hero />
        <Deals />
        
        <CategoryGrid 
          title="Home and outdoor" 
          bannerBg="#FFEEDB" 
          bannerText="🌻"
          subItems={homeAndOutdoorItems} 
        />
        
        <CategoryGrid 
          title="Consumer electronics and gadgets" 
          bannerBg="#E5F1FF" 
          bannerText="💻"
          subItems={electronicsItems} 
        />
        
        <QuoteForm />
        <Recommended />
        <Services />
        <Suppliers />
      </main>

      <Footer />
    </div>
  );
}

export default App;