import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PromoPoster from './components/PromoPoster';
import DownloadSection from './components/DownloadSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <PromoPoster />
      <DownloadSection />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
