import { useRef, useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_3po56z4", // ✅ Service ID
        "template_gi6hgeo", // ✅ Template ID
        formRef.current,
        "b38YoQAiN0ALdTKut", // ✅ Public Key
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          formRef.current.reset();
        },
        (error) => {
          console.error(error);
          setStatus("Failed to send message. Please try again.");
        },
      );
  };

  return (
    <section id="contact" className="py-24 bg-[#1a1612]">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        {/* LEFT INFO */}
        <div className="text-[#f5f0e8]">
          <h2 className="font-display text-5xl mb-6">
            Let&apos;s Work Together
          </h2>

          <p className="text-[#c9b896] mb-10">
            Ready to source premium metals? Contact us for quotes or custom
            orders.
          </p>

          <p className="text-lg mb-2">📞 8220459971 / 9443071405</p>
          <p className="text-lg mb-2">✉️ senthilkumarv742@gmail.com</p>
          <p className="text-lg">
            📍 3, Viswanathr Colony, Kumbakonam, Tamil Nadu 612001
          </p>
        </div>

        {/* FORM */}
        <div className="bg-[#2d2520] p-8 rounded-3xl shadow-2xl">
          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#1a1612] text-white"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#1a1612] text-white"
            />

            <select
              name="metal"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#1a1612] text-white"
            >
              <option value="">Select Metal</option>
              <option>Brass</option>
              <option>Copper</option>
              <option>Kalasam</option>
            </select>

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              required
              className="w-full px-4 py-3 rounded-lg bg-[#1a1612] text-white"
            />

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#cd7f32] text-[#1a1612] font-semibold rounded-xl"
            >
              Send Message
            </button>

            {status && (
              <p className="text-center text-[#d4af37] mt-4">{status}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
