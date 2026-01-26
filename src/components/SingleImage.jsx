import { useParams, useNavigate } from "react-router-dom";
import { productMedia } from "./productMedia";

export default function SingleImage() {
  const { productId, imageIndex } = useParams();
  const navigate = useNavigate();

  const image = productMedia[productId]?.images?.[Number(imageIndex)];

  if (!image) {
    return <p className="text-center py-20">Image not found</p>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black">
      <img src={image} alt="Product" className="max-h-[80vh] rounded-lg" />

      <button
        onClick={() => navigate(-1)}
        className="mt-6 px-6 py-2 bg-[#d4af37] text-black rounded"
      >
        ← Back to Gallery
      </button>
    </div>
  );
}
