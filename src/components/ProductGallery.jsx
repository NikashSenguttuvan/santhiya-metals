import { useParams, useNavigate } from "react-router-dom";
import { productMedia } from "../components/productMedia";

export default function ProductGallery() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const media = productMedia[productId];

  if (!media) {
    return (
      <div className="py-20 text-center text-white">Product not found</div>
    );
  }

  return (
    <section className="py-20 bg-[#1a1612] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl text-[#d4af37] mb-8 capitalize">
          {productId} Gallery
        </h1>

        {/* VIDEO */}
        {media.video && (
          <div className="mb-10">
            <video controls className="w-full max-h-[500px] rounded-xl">
              <source src={media.video} type="video/mp4" />
              Your browser does not support video.
            </video>
          </div>
        )}

        {/* IMAGES */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {media.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${productId} ${index + 1}`}
              onClick={() => navigate(`/gallery/${productId}/${index}`)}
              className="h-48 w-full object-cover rounded-xl cursor-pointer hover:scale-105 transition"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
