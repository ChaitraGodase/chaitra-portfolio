import React, { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "bg-dark text-light" : "bg-white text-black min-h-screen"}>
      
      {/* NAVBAR */}
      <nav className="p-5 flex justify-between items-center shadow-lg bg-card">
        <h1 className="text-2xl font-bold text-primary">Chaitra Godase</h1>
        <button
          className="px-4 py-2 bg-primary rounded-full text-dark font-semibold"
          onClick={() => setDark(!dark)}
        >
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </nav>

      {/* HERO SECTION */}
      <header className="text-center py-20">
        <h2 className="text-4xl font-bold">AI & ML Engineer | Data Analyst</h2>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-300">
          Passionate about Machine Learning, Deep Learning, Computer Vision,
          and Data Analytics. I build intelligent systems that solve meaningful
          real-world problems.
        </p>

        <div className="mt-8 space-x-4">
          <a href="#projects" className="px-6 py-3 bg-primary text-dark font-bold rounded-full">
            View Projects
          </a>
          <a href="#contact" className="px-6 py-3 border border-primary rounded-full">
            Contact Me
          </a>
        </div>
      </header>

      {/* SKILLS */}
      <section id="skills" className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          {/* Programming Skills */}
          <div className="bg-card p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Programming & Data</h3>
            <div className="flex flex-wrap gap-2">
              {["Python","SQL","Excel","Power BI","Pandas","NumPy"].map(s => (
                <span key={s} className="bg-gray-700 px-3 py-1 rounded-full text-sm">{s}</span>
              ))}
            </div>
          </div>

          {/* AI/ML Skills */}
          <div className="bg-card p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-3">AI / ML / DL</h3>
            <div className="flex flex-wrap gap-2">
              {["Machine Learning","Deep Learning","TensorFlow","Keras","PyTorch","OpenCV"]
              .map(s => (
                <span key={s} className="bg-gray-700 px-3 py-1 rounded-full text-sm">{s}</span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="bg-card p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Tools & Other</h3>
            <div className="flex flex-wrap gap-2">
              {["Streamlit","GitHub","HTML","CSS","UI/UX"].map(s => (
                <span key={s} className="bg-gray-700 px-3 py-1 rounded-full text-sm">{s}</span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-16 px-6 bg-card">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          {/* Project 1 */}
          <div className="bg-dark p-6 rounded-xl shadow-xl">
            <h3 className="text-xl font-semibold text-primary">COVID-19 Death Rate Prediction</h3>
            <p className="mt-3">
              ML model to predict COVID-19 death rates using TensorFlow and
              real healthcare data.
            </p>
            <p className="mt-2 text-sm text-gray-400">Tech: ML, Python, TensorFlow</p>
          </div>

          {/* Project 2 */}
          <div className="bg-dark p-6 rounded-xl shadow-xl">
            <h3 className="text-xl font-semibold text-primary">AI Garbage Detection</h3>
            <p className="mt-3">
              Deep Learning & Computer Vision system to detect roadside garbage
              using OpenCV & PyTorch.
            </p>
            <p className="mt-2 text-sm text-gray-400">Tech: PyTorch, OpenCV, Streamlit</p>
          </div>

          {/* Project 3 */}
          <div className="bg-dark p-6 rounded-xl shadow-xl">
            <h3 className="text-xl font-semibold text-primary">AI Virtual Painter</h3>
            <p className="mt-3">
              Deep learning based digital drawing tool tracking user motion to generate strokes.
            </p>
            <p className="mt-2 text-sm text-gray-400">Tech: TensorFlow, Keras, CV</p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Me</h2>

        <div className="max-w-xl mx-auto bg-card p-8 rounded-xl shadow-lg space-y-4 text-lg">
          <p><strong>Email:</strong> <a href="mailto:godasechaitra@gmail.com">godasechaitra@gmail.com</a></p>
          <p><strong>Phone:</strong> +91 9322869033</p>
          <p><strong>Location:</strong> Chhatrapati Sambhajinagar, India</p>
          <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/chaitra-godase-527b2b288/">Click Here</a></p>
          <p><strong>GitHub:</strong> <a href="https://github.com/ChaitraGodase">github.com/ChaitraGodase</a></p>
        </div>
      </section>

      <footer className="text-center py-6 text-gray-500">
        © {new Date().getFullYear()} Chaitra Godase — AI & ML Portfolio
      </footer>
      
    </div>
  );
}
