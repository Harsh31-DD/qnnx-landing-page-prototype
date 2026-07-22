import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductSuite from '@/components/ProductSuite';
import Sovereignty from '@/components/Sovereignty';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <Navbar />
      <Hero />
      <Sovereignty />
      <ProductSuite />
      <CTA />
      <Footer />
    </main>
  );
}
