import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { productMedia } from "../components/productMedia";

export default function Products() {
  const navigate = useNavigate();
  const [openProduct, setOpenProduct] = useState(null);

  const products = [
    {
      id: "brass",
      name: "Brass",
      price: "Custom Pricing",
      description: "Premium handcrafted brass",
    },
    {
      id: "copper",
      name: "Copper",
      price: "Custom Pricing",
      description: "High-grade pure copper",
    },
    {
      id: "kalasam",
      name: "Kalasam",
      price: "Custom Pricing",
      description: "Traditional brass & copper kalasam",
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
          {products.map((product) => {
            const media = productMedia[product.id];

            return (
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
                    src={media.images[0]}
                    alt={product.name}
                    className="w-full md:w-64 h-48 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <h3 className="font-display text-2xl text-[#f5f0e8]">
                      {product.name}
                    </h3>
                    <p className="text-[#a89f8f] mt-2">{product.description}</p>
                    <p className="text-[#d4af37] font-semibold mt-3">
                      {product.price}
                    </p>
                  </div>

                  <div className="text-[#d4af37] text-3xl font-bold">
                    {openProduct === product.id ? "−" : "+"}
                  </div>
                </button>

                {/* IMAGE PREVIEW GRID */}
                {openProduct === product.id && (
                  <div className="px-6 pb-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {media.images.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={`${product.name} ${index + 1}`}
                          onClick={() => navigate(`/gallery/${product.id}`)}
                          className="h-40 w-full object-cover rounded-xl hover:scale-105 transition cursor-pointer"
                        />
                      ))}
                    </div>

                    {/* VIEW ALL BUTTON */}
                    <button
                      onClick={() => navigate(`/gallery/${product.id}`)}
                      className="mt-6 text-[#d4af37] underline"
                    >
                      View full gallery
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
