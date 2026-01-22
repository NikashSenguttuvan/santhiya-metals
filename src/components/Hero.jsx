export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-[#f5f0e8] leading-tight">
          Crafted Excellence in{" "}
          <span className="brass-shimmer bg-clip-text text-transparent inline-block">
            Metal
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-[#d6cfc2] max-w-2xl">
          Discover our premium collection of brass, copper, and kalasam —
          handcrafted for tradition, durability, and elegance.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-[#d4af37] to-[#cd7f32] text-[#1a1612] hover:scale-105 transition"
          >
            Enquire Now
          </a>

          <a
            href="#products"
            className="px-8 py-4 rounded-full font-semibold border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a1612] transition"
          >
            View Products
          </a>
        </div>
      </div>
    </section>
  );
}
