import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import KalasamDetails from "./components/KalasamDetails";
import Features from "./components/Features";
import ProductSpecifications from "./components/ProductSpecifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProductGallery from "./components/ProductGallery";
import SingleImage from "./components/SingleImage";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Products />
              <KalasamDetails />
              <Features />

              {/* ✅ SPECIFICATIONS ADDED TO WEBPAGE */}
              <ProductSpecifications />

              <Contact />
            </>
          }
        />

        <Route path="/gallery/:productId" element={<ProductGallery />} />
        <Route
          path="/gallery/:productId/:imageIndex"
          element={<SingleImage />}
        />
      </Routes>

      <Footer />
    </>
  );
}
