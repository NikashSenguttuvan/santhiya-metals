import { useParams, useNavigate } from "react-router-dom";
import { productMedia } from "./productMedia";

export default function ProductGallery() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = productMedia[productId];

  if (!product) {
    return <p className="text-center py-20">Product not found</p>;
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-8 capitalize">
        {productId} Gallery
      </h2>

      {/* VIDEO (only if exists) */}
      {product.video && (
        <video
          src={product.video}
          controls
          className="w-full max-w-3xl mb-10 rounded-lg"
        />
      )}

      {/* IMAGES */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {product.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`${productId} ${index + 1}`}
            className="cursor-pointer rounded-lg hover:scale-105 transition"
            onClick={() => navigate(`/gallery/${productId}/${index}`)}
          />
        ))}
      </div>
    </section>
  );
}
