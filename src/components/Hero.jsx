import profile from "../assets/profile.jpeg";
import resume from "../assets/resume.pdf";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaDownload
} from "react-icons/fa";

function Hero() {
  return (
    <section
      className="
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      relative
      overflow-hidden
      "
    >
      {/* Glow Effects */}

      <div
        className="
        absolute
        w-[400px]
        h-[400px]
        bg-blue-500/20
        blur-[150px]
        rounded-full
        top-20
        left-10
        "
      />

      <div
        className="
        absolute
        w-[400px]
        h-[400px]
        bg-purple-500/20
        blur-[150px]
        rounded-full
        bottom-10
        right-10
        "
      />

      <div
        className="
        max-w-7xl
        mx-auto
        grid
        md:grid-cols-2
        gap-12
        items-center
        "
      >
        {/* LEFT */}

        <motion.div
          initial={{
            opacity: 0,
            x: -100
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: 1
          }}
        >
          <p className="text-blue-400 mb-3 font-medium">
            Java Full Stack Developer
          </p>

          <h1
            className="
            text-5xl
            md:text-7xl
            font-bold
            leading-tight
            "
          >
            Nikhil
            <br />
            Gupta
          </h1>

          <div className="mt-5 text-2xl text-purple-400">
            <TypeAnimation
              sequence={[
                "Java Developer",
                2000,
                "React Developer",
                2000,
                "Spring Boot Developer",
                2000,
                "Problem Solver",
                2000
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          {/* Tech Pills */}

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30">
              Java
            </span>

            <span className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30">
              React
            </span>

            <span className="px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30">
              Spring Boot
            </span>

            <span className="px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30">
              MySQL
            </span>
          </div>

          <p
            className="
            mt-6
            text-gray-300
            max-w-lg
            "
          >
            MCA student passionate about building scalable
            web applications using Java, Spring Boot,
            React and MySQL. Currently looking for
            Full Stack Developer opportunities.
          </p>

          {/* Buttons */}

          <div
            className="
            flex
            flex-wrap
            gap-4
            mt-8
            "
          >
            <a
              href={resume}
              download
              className="
              px-6
              py-3
              rounded-xl
              bg-blue-600
              hover:bg-blue-700
              flex
              items-center
              gap-2
              "
            >
              <FaDownload />
              Download Resume
            </a>

            <a
              href="https://wa.me/916396606314"
              target="_blank"
              rel="noreferrer"
              className="
              px-6
              py-3
              rounded-xl
              bg-green-600
              hover:bg-green-700
              "
            >
              Hire Me
            </a>
          </div>

          {/* Social */}

          <div
            className="
            flex
            gap-5
            text-3xl
            mt-8
            "
          >
            <a
              href="https://github.com/NikhilGupta1229"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/nikhil-gupta-06b857332/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://wa.me/916396606314"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
            </a>
          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{
            opacity: 0,
            x: 100
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: 1
          }}
          className="
          flex
          justify-center
          "
        >
          <div className="relative">
            <div
              className="
              absolute
              inset-0
              bg-gradient-to-r
              from-blue-500
              to-purple-500
              blur-3xl
              opacity-40
              rounded-full
              "
            />

            <img
              src={profile}
              alt="Nikhil Gupta"
              className="
              relative
              w-[350px]
              h-[350px]
              object-cover
              rounded-full
              border-4
              border-blue-500
              shadow-2xl
              "
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;