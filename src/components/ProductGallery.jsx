import { useParams, useNavigate } from "react-router-dom";

/* Brass */
import brass1 from "../assets/products/brass/1.jpeg";
import brass2 from "../assets/products/brass/2.jpeg";
import brass3 from "../assets/products/brass/3.jpeg";
import brass4 from "../assets/products/brass/4.jpeg";
import brass5 from "../assets/products/brass/5.jpeg";
import brass6 from "../assets/products/brass/6.jpeg";
import brass7 from "../assets/products/brass/7.jpeg";

/* Copper */
import copper1 from "../assets/products/copper/1.jpeg";
import copper2 from "../assets/products/copper/2.jpeg";
import copper3 from "../assets/products/copper/3.jpeg";

/* Kalasam */
import kalasam1 from "../assets/products/kalasam/1.jpeg";
import kalasam2 from "../assets/products/kalasam/2.jpeg";
import kalasam3 from "../assets/products/kalasam/3.jpeg";
import kalasam4 from "../assets/products/kalasam/4.jpeg";
import kalasam5 from "../assets/products/kalasam/5.jpeg";
import kalasam6 from "../assets/products/kalasam/6.jpeg";
import kalasam7 from "../assets/products/kalasam/7.jpeg";

const galleryData = {
  brass: [brass1, brass2, brass3, brass4, brass5, brass6, brass7],
  copper: [copper1, copper2, copper3],
  kalasam: [
    kalasam1,
    kalasam2,
    kalasam3,
    kalasam4,
    kalasam5,
    kalasam6,
    kalasam7,
  ],
};

export default function ProductGallery() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const images = galleryData[productId];

  if (!images) {
    return <p className="text-center text-white">Product not found</p>;
  }

  return (
    <section className="min-h-screen bg-[#1a1612] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-[#d4af37] font-semibold"
        >
          ← Back to Products
        </button>

        <h2 className="font-display text-5xl text-[#f5f0e8] mb-12 capitalize">
          {productId} Gallery
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${productId} ${index + 1}`}
              onClick={() => navigate(`/gallery/${productId}/${index}`)}
              className="w-full h-64 object-cover rounded-xl hover:scale-105 transition cursor-pointer"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
