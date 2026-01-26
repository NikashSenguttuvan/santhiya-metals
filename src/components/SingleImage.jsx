import { useParams, useNavigate } from "react-router-dom";
import { productMedia } from "../components/productMedia";

export default function SingleImage() {
  const { productId, imageIndex } = useParams();
  const navigate = useNavigate();

  const media = productMedia[productId];
  const img = media?.images[imageIndex];

  if (!img) {
    return <div className="py-20 text-center text-white">Image not found</div>;
  }

  return (
    <section className="min-h-screen bg-black flex flex-col items-center justify-center">
      <img src={img} alt="Product" className="max-h-[80vh] rounded-xl" />

      <button
        onClick={() => navigate(-1)}
        className="mt-6 text-[#d4af37] underline"
      >
        Back to gallery
      </button>
    </section>
  );
}
