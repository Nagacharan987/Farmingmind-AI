import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";

function Home() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 min-h-screen">
        
        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="p-6">
          <Hero />
          <Features />
        </div>

      </div>
    </div>
  );
}

export default Home;