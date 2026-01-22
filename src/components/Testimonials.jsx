export default function Testimonials() {
  return (
    <section className="py-24 bg-[#231f1b]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-display text-5xl font-bold text-center text-[#f5f0e8] mb-16">
          What Our Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              text: "Outstanding brass quality and fast delivery.",
              name: "Sarah Mitchell",
            },
            {
              text: "Consistently excellent copper supply.",
              name: "James Rodriguez",
            },
            {
              text: "Perfect bronze alloy for our sculpture.",
              name: "Emily Chen",
            },
          ].map((t) => (
            <div key={t.name} className="p-8 bg-[#2d2520] rounded-2xl">
              <p className="italic text-[#c9b896] mb-6">“{t.text}”</p>
              <p className="font-semibold text-[#f5f0e8]">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
