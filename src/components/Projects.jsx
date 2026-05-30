import { projects } from "../data/projects";

import { motion } from "framer-motion";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  return (
    <section
      id="projects"
      className="
      py-24
      px-6
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        "
      >
        <motion.h2
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          className="
          text-5xl
          font-bold
          text-center
          mb-20
          "
        >
          Featured Projects
        </motion.h2>

        <div
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
          "
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 100,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
              }}
              whileHover={{
                y: -15,
                scale: 1.03,
              }}
              className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              backdrop-blur-xl
              bg-white/5
              p-6
              "
            >
              {/* Glow */}

              <div
                className={`
                absolute
                inset-0
                opacity-20
                bg-gradient-to-r
                ${project.color}
                `}
              />

              <div className="relative">
                <h3
                  className="
                  text-2xl
                  font-bold
                  mb-4
                  "
                >
                  {project.title}
                </h3>

                <p
                  className="
                  text-gray-300
                  mb-5
                  "
                >
                  {project.description}
                </p>

                {/* Tech */}

                <div
                  className="
                  flex
                  flex-wrap
                  gap-2
                  mb-6
                  "
                >
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="
                      px-3
                      py-1
                      rounded-full
                      text-sm
                      bg-white/10
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}

                <div
                  className="
                  flex
                  gap-4
                  "
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                    flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-xl
                    bg-blue-600
                    hover:bg-blue-700
                    "
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                    flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-xl
                    bg-purple-600
                    hover:bg-purple-700
                    "
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
<div
  className="
 grid
 md:grid-cols-4
 gap-6
 mb-16
 "
>
  <div className="card text-center">
    <h3 className="text-4xl font-bold">3+</h3>

    <p>Projects</p>
  </div>

  <div className="card text-center">
    <h3 className="text-4xl font-bold">MCA</h3>

    <p>Degree</p>
  </div>

  <div className="card text-center">
    <h3 className="text-4xl font-bold">Java</h3>

    <p>Primary Skill</p>
  </div>

  <div className="card text-center">
    <h3 className="text-4xl font-bold">8.84</h3>

    <p>CGPA</p>
  </div>
</div>;
export default Projects;
