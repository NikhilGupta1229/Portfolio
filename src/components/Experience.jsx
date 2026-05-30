import { motion } from "framer-motion";

function Experience() {
  return (
    <section
      id="experience"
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
          Journey
        </h2>

        <div className="relative">

          <div
            className="
            absolute
            left-4
            top-0
            h-full
            w-1
            bg-blue-500
            "
          />

          {/* MCA */}

          <motion.div
            whileInView={{
              opacity: 1,
              x: 0
            }}
            initial={{
              opacity: 0,
              x: -100
            }}
            className="
            ml-12
            mb-10
            bg-white/5
            p-6
            rounded-2xl
            "
          >
            <h3 className="font-bold text-xl">
              MCA
            </h3>

            <p>
              Noida Institute of Engineering
              & Technology
            </p>

            <p>
              CGPA: 8.84
            </p>
          </motion.div>

          {/* Internship */}

          <motion.div
            whileInView={{
              opacity: 1,
              x: 0
            }}
            initial={{
              opacity: 0,
              x: 100
            }}
            className="
            ml-12
            mb-10
            bg-white/5
            p-6
            rounded-2xl
            "
          >
            <h3 className="font-bold text-xl">
              Java Full Stack Internship
            </h3>

            <p>
              EduSkills Academy
            </p>

            <p>
              Worked with Java,
              HTML, CSS,
              JavaScript,
              JDBC and MySQL.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Experience;