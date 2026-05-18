import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProperties from './components/FeaturedProperties';
import PopularCities from './components/PopularCities';
import WhyUs from './components/WhyUs';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProperties />
        <PopularCities />
        <WhyUs />
        <Stats />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
