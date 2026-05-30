import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">
          About Me
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-white/5 p-8 rounded-3xl"
        >
          <p className="text-lg text-gray-300 leading-8">
            I am Nikhil Gupta, an MCA student and Java Full Stack Developer
            passionate about building scalable applications using Java,
            Spring Boot, React and MySQL.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;