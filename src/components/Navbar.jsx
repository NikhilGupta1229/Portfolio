import { Link } from "react-scroll";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      backdrop-blur-xl
      bg-white/5
      border-b
      border-white/10
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-4
        flex
        justify-between
        items-center
        "
      >
        <h1
          className="
          text-2xl
          font-bold
          bg-gradient-to-r
          from-blue-400
          to-purple-500
          text-transparent
          bg-clip-text
          "
        >
          Nikhil Gupta
        </h1>

        <div className="hidden md:flex gap-8">

          <Link
            to="about"
            smooth
            duration={500}
            className="cursor-pointer hover:text-blue-400"
          >
            About
          </Link>

          <Link
            to="skills"
            smooth
            duration={500}
            className="cursor-pointer hover:text-blue-400"
          >
            Skills
          </Link>

          <Link
            to="projects"
            smooth
            duration={500}
            className="cursor-pointer hover:text-blue-400"
          >
            Projects
          </Link>

          <Link
            to="contact"
            smooth
            duration={500}
            className="cursor-pointer hover:text-blue-400"
          >
            Contact
          </Link>

        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;