import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Semester from "./Semester";
import Contact from "./Contact";




/* ================= HOME PAGE ================= */
function Home() {
   // ✅ BACKEND MESSAGE STATE
  const [backendMsg, setBackendMsg] = useState("");

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((res) => res.text())
      .then((data) => setBackendMsg(data))
      .catch((err) => console.log(err));
  }, []);
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
           
            <div className="leading-tight">
              <p className="text-white font-bold tracking-wide">LUMINA</p>
              <p className="text-xs text-slate-400">Learn. Build. Succeed.</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-sm text-slate-300">
             <Link to="/semester" className="hover:text-white cursor-pointer">
               Semester
                </Link>

            {/* Student Register → Login */}
            <Link to="/register" className="hover:text-white cursor-pointer">
               Register
            </Link>

            {/* Student Account → Login */}
            <Link to="/login" className="hover:text-white cursor-pointer">
              Student Account
            </Link>

            <Link to="/contact" className="hover:text-white cursor-pointer">
              Contact Admin
                    </Link>

          </ul>

          {/* Mobile Button */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() =>
              document.getElementById("mobileMenu").classList.toggle("hidden")
            }
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobileMenu"
          className="hidden md:hidden bg-[#020617] border-t border-white/10"
        >
          <ul className="flex flex-col px-6 py-4 gap-4 text-slate-300">
              <Link to="/semester" className="hover:text-white cursor-pointer">
                  Semester
                </Link>

            <Link to="/register" className="hover:text-white cursor-pointer">
              Register
              </Link>


            <Link to="/login" className="hover:text-white">
              Student Account
            </Link>

            <Link to="/contact" className="hover:text-white cursor-pointer">
               Contact Admin
                </Link>

          </ul>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section
        className="hero pt-24"
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              rgba(15, 23, 42, 0.75),
              rgba(15, 23, 42, 0.4)
            ),
            url(/background.png)
          `,
        }}
      >
        <div className="hero-content">
          <h1 className="hero-title">Built for Better Learning</h1>

          <p className="animated-text-wrapper">
            <span className="animated-text">
              A centralized platform for B.Tech CSE students to access
              semester-wise notes, previous year question papers, and
              essential learning resources.
            </span>
          </p>

        
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="bg-[#020617] py-28">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Carefully designed academic resources to support your learning journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { icon: "📘", title: "Semester Notes", desc: "Well-structured notes as per university syllabus." },
              { icon: "📝", title: "Previous Year Papers", desc: "Practice real exam questions and patterns." },
              { icon: "📚", title: "Subject-wise Notes", desc: "Organized notes by subjects and units." },
              { icon: "⭐", title: "Important PDFs", desc: "Hand-picked PDFs for quick revision." },
              { icon: "🎯", title: "Learning Resources", desc: "Extra material to strengthen fundamentals." },
              { icon: "🔐", title: "Admin Uploads", desc: "Verified content uploaded by admin only." },
            ].map((item, index) => (
              <div
                key={index}
                className="
                  rounded-2xl
                  bg-gradient-to-br from-slate-900 to-slate-800
                  border border-slate-700
                  p-8
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-blue-500/60
                  hover:shadow-[0_20px_40px_rgba(37,99,235,0.18)]
                "
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CREATOR ================= */}
      <section className="bg-[#020617] py-28">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-blue-500/40 to-sky-400/40 blur-xl opacity-60 group-hover:opacity-90 transition"></div>
              <img
                src="/feature.jpg"
                alt="Rinki Singha Roy"
                className="relative w-80 h-[420px] object-cover rounded-3xl border border-white/10 shadow-2xl transform transition duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="uppercase tracking-[0.3em] text-slate-400 text-sm mb-4">
              Behind Lumina
            </p>
            <h2 className="text-4xl font-bold text-white mb-3">
              Rinki Singha Roy
            </h2>
            <p className="text-blue-400 font-medium mb-6">
              B.Tech CSE Student · FullStack Developer
            </p>
            <p className="text-slate-300 leading-relaxed mb-6">
              Lumina was created to make academic resources clean, accessible,
              and stress-free for students. This project reflects my journey
              as a developer and my passion for thoughtful, student-focused design.
            </p>
            <p className="text-slate-400">
              📧 <span className="text-slate-300">rinkisingharoy@gmail.com</span>
            </p>
          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        © {new Date().getFullYear()} Lumina · Built with 💙 by Rinki Singha Roy
      </footer>
    </>
  );
}

/* ================= APP ROUTES ================= */
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/semester" element={<Semester />} />
      <Route path="/contact" element={<Contact />} />


    </Routes>
  );
}

export default App;
