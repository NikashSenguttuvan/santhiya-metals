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

const imageMap = {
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

export default function SingleImage() {
  const { productId, imageIndex } = useParams();
  const navigate = useNavigate();

  const images = imageMap[productId];
  const image = images?.[imageIndex];

  if (!image) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1a1612] text-white">
        Image not found
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#1a1612] flex flex-col items-center justify-center px-6">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 text-[#d4af37] font-semibold"
      >
        ← Back
      </button>

      <img
        src={image}
        alt={`${productId} image`}
        className="max-h-[80vh] max-w-full object-contain rounded-xl shadow-2xl"
      />
    </section>
  );
}
