

const features = [
  { icon: "⚡", title: "Fast", desc: "Powered by Vite for lightning speed" },
  { icon: "🎨", title: "Beautiful", desc: "Styled with Tailwind CSS utilities" },
  { icon: "🔧", title: "Flexible", desc: "React components, fully customizable" },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <span className="text-xl font-bold text-blue-600">MyApp</span>
        <ul className="flex gap-6 text-gray-600 text-sm">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">About</li>
          <li className="hover:text-blue-600 cursor-pointer">Services</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-4 bg-gradient-to-b from-blue-50 to-white">
        <span className="text-xs font-semibold tracking-widest text-blue-600 uppercase mb-3">
          Welcome to MyApp
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Build something amazing <br /> with React + Tailwind
        </h1>
        <p className="text-gray-500 text-lg mb-8 max-w-xl">
          A modern, fast, and beautiful starter template for your next project.
        </p>
        <div className="flex gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
          <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-8 bg-white">
        <h2 className="text-center text-2xl font-bold text-gray-800 mb-10">
          Why choose us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((f) => (
            <div
              key={f.title}
              className="border border-gray-200 rounded-xl p-6 text-center hover:shadow-md transition"
            >
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-gray-100 text-center text-sm text-gray-500 py-6">
        © 2026 MyApp. All rights reserved.
      </footer>

    </div>
  );
}