import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import KalasamDetails from "./components/KalasamDetails";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProductGallery from "./components/ProductGallery";
import SingleImage from "./components/SingleImage";
import ProductSpecifications from "./components/ProductSpecifications";

export default function App() {
  return (
    <>
      {/* Fixed Navbar */}
      <Navbar />

      {/* Main content offset for navbar */}
      <main className="pt-24">
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <section id="products">
                  <Products />
                </section>
                <KalasamDetails />
                <section id="about">
                  <Features />
                </section>
                <section id="contact">
                  <Contact />
                </section>
              </>
            }
          />

          {/* Product Gallery */}
          <Route path="/gallery/:productId" element={<ProductGallery />} />

          {/* Single Image View */}
          <Route
            path="/gallery/:productId/:imageIndex"
            element={<SingleImage />}
          />

          {/* Product Specifications */}
          <Route path="/specifications" element={<ProductSpecifications />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
