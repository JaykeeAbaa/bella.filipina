import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { About } from "./components/About";
import { ProductCategories } from "./components/ProductCategories";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <About />
        <ProductCategories />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}