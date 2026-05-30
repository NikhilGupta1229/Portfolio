import { skills } from "../data/skills";

import { motion } from "framer-motion";

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2
          className="
          text-5xl
          font-bold
          text-center
          mb-16
          "
        >
          Skills
        </h2>

        <div className="space-y-8">

          {skills.map((skill) => (

            <motion.div
              key={skill.name}
              initial={{
                opacity: 0
              }}
              whileInView={{
                opacity: 1
              }}
            >

              <div
                className="
                flex
                justify-between
                mb-2
                "
              >
                <span>
                  {skill.name}
                </span>

                <span>
                  {skill.level}%
                </span>
              </div>

              <div
                className="
                w-full
                h-4
                bg-gray-700
                rounded-full
                "
              >
                <motion.div
                  initial={{
                    width: 0
                  }}
                  whileInView={{
                    width:
                      `${skill.level}%`
                  }}
                  transition={{
                    duration: 1
                  }}
                  className="
                  h-4
                  rounded-full
                  bg-gradient-to-r
                  from-blue-500
                  to-purple-500
                  "
                />
              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;