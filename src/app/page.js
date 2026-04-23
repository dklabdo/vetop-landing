import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Vets from '../components/Vets';
import Marketplace from '../components/Marketplace';
import Blog from '../components/Blog';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Download from '../components/Download';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Vets />
        <Marketplace />
        <Blog />
        <Testimonials />
        <Pricing />
        <Download />
      </main>
      <Footer />
    </>
  );
}
