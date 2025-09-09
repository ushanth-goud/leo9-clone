import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "Work", "Services", "About", "Contact"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-md z-50 shadow-md">
        <div className="flex items-center justify-between p-6 max-w-7xl mx-auto">
          {/* Logo */}
          <h1 className="text-2xl font-bold tracking-wide text-purple-500">Leo9 Clone</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-lg">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="cursor-pointer hover:text-purple-400 transition"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden flex flex-col items-center gap-6 pb-6 text-lg bg-black/80"
          >
            {navItems.map((item, index) => (
              <li
                key={index}
                className="cursor-pointer hover:text-purple-400 transition"
              >
                {item}
              </li>
            ))}
          </motion.ul>
        )}
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-40 md:pt-52">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          We Design Experiences for the <span className="text-purple-500">Future</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-6 text-gray-300 max-w-2xl"
        >
          Bringing creativity and technology together to build digital solutions that inspire, engage, and deliver results.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-10 flex gap-6"
        >
          <button className="px-8 py-3 bg-purple-600 rounded-2xl hover:bg-purple-700 transition shadow-lg font-medium">
            Get Started
          </button>
          <button className="px-8 py-3 border border-gray-400 rounded-2xl hover:bg-gray-800 transition font-medium">
            Learn More
          </button>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-16"
        >
          <img
            src="https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1400&q=80"
            alt="Hero Visual"
            className="w-full max-w-4xl rounded-2xl shadow-2xl"
          />
        </motion.div>
      </section>
    </div>
  );
}
