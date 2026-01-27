import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-20 px-6">

      {/* Page Heading */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-white mb-4">
          Contact Admin
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Have a question, suggestion, or issue? Feel free to reach out.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* LEFT: ADMIN INFO + PHOTO */}
        <div className="text-center md:text-left">

          {/* PHOTO WITH GLOW */}
          <div className="relative inline-block mb-8 group">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-blue-500/40 to-sky-400/40 blur-xl opacity-60 group-hover:opacity-90 transition"></div>

            <img
              src="/admin.jpg"
              alt="Rinki Singha Roy"
              className="relative w-72 h-[380px] object-cover rounded-3xl border border-white/10 shadow-2xl"
            />
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">
            Rinki Singha Roy
          </h2>

          <p className="text-blue-400 font-medium mb-4">
            Creator & Admin · Lumina
          </p>

          <p className="text-slate-300 leading-relaxed max-w-md mb-6">
            Lumina was created to support students with clean, reliable,
            and well-organized academic resources. If you face any issue
            or have suggestions, I’d be happy to hear from you.
          </p>

          <p className="text-slate-400">
            📧 <span className="text-slate-300">rinkisingharoy@gmail.com</span>
          </p>
        </div>

        {/* RIGHT: CONTACT FORM */}
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl">
          <h3 className="text-2xl font-semibold text-white mb-6 text-center">
            Send a Message
          </h3>

          <form className="space-y-5" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              required
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
