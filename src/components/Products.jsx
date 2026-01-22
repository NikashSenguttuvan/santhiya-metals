import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ===== BRASS (7) ===== */
import brass1 from "../assets/products/brass/1.jpeg";
import brass2 from "../assets/products/brass/2.jpeg";
import brass3 from "../assets/products/brass/3.jpeg";
import brass4 from "../assets/products/brass/4.jpeg";
import brass5 from "../assets/products/brass/5.jpeg";
import brass6 from "../assets/products/brass/6.jpeg";
import brass7 from "../assets/products/brass/7.jpeg";

/* ===== COPPER (3) ===== */
import copper1 from "../assets/products/copper/1.jpeg";
import copper2 from "../assets/products/copper/2.jpeg";
import copper3 from "../assets/products/copper/3.jpeg";

/* ===== KALASAM (7) ===== */
import kalasam1 from "../assets/products/kalasam/1.jpeg";
import kalasam2 from "../assets/products/kalasam/2.jpeg";
import kalasam3 from "../assets/products/kalasam/3.jpeg";
import kalasam4 from "../assets/products/kalasam/4.jpeg";
import kalasam5 from "../assets/products/kalasam/5.jpeg";
import kalasam6 from "../assets/products/kalasam/6.jpeg";
import kalasam7 from "../assets/products/kalasam/7.jpeg";

export default function Products() {
  const navigate = useNavigate();
  const [openProduct, setOpenProduct] = useState(null);

  const products = [
    {
      id: "brass",
      name: "Brass",
      price: "custom pricing",
      cover: brass1,
      images: [brass1, brass2, brass3, brass4, brass5, brass6, brass7],
    },
    {
      id: "copper",
      name: "Copper",
      price: "custom pricing",
      cover: copper1,
      images: [copper1, copper2, copper3],
    },
    {
      id: "kalasam",
      name: "Kalasam",
      price: "Custom Pricing",
      cover: kalasam1,
      images: [
        kalasam1,
        kalasam2,
        kalasam3,
        kalasam4,
        kalasam5,
        kalasam6,
        kalasam7,
      ],
    },
  ];

  const toggleProduct = (id) => {
    setOpenProduct(openProduct === id ? null : id);
  };

  return (
    <section id="products" className="py-24 bg-[#231f1b]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-display text-5xl text-center mb-16 text-[#f5f0e8]">
          Our Products
        </h2>

        <div className="space-y-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-[#2d2520] rounded-2xl overflow-hidden"
            >
              {/* PRODUCT HEADER */}
              <button
                onClick={() => toggleProduct(product.id)}
                className="w-full flex flex-col md:flex-row items-center gap-6 p-6 text-left"
              >
                <img
                  src={product.cover}
                  alt={product.name}
                  className="w-full md:w-64 h-48 object-cover rounded-xl"
                />

                <div className="flex-1">
                  <h3 className="font-display text-2xl text-[#f5f0e8]">
                    {product.name}
                  </h3>
                  <p className="text-[#a89f8f] mt-2">
                    Premium handcrafted {product.name.toLowerCase()}
                  </p>
                  <p className="text-[#d4af37] font-semibold mt-3">
                    {product.price}
                  </p>
                </div>

                <div className="text-[#d4af37] text-3xl font-bold">
                  {openProduct === product.id ? "−" : "+"}
                </div>
              </button>

              {/* IMAGE GALLERY */}
              {openProduct === product.id && (
                <div className="px-6 pb-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {product.images.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`${product.name} ${index + 1}`}
                        onClick={() => navigate(`/gallery/${product.id}`)}
                        className="h-40 w-full object-cover rounded-xl hover:scale-105 transition cursor-pointer"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
