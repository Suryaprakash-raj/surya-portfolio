import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const Experience = () => {
  const experiences = [
    {
      role: "MERN Stack Developer Intern",
      company: "Ether Services – Coimbatore",
      duration: "Apr 2025 – Jul 2025",
      description: "Working on full-stack web applications using MongoDB, Express, React, and Node.js.",
    },
    {
      role: "Digital Marketing Intern",
      company: "Appin Technologies – Coimbatore",
      duration: "Previous",
      description: "Assisted in digital marketing campaigns and SEO optimization.",
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Work Experience</h2>
        <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
      </div>

      <div className="max-w-3xl mx-auto">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-8 relative pl-8 border-l-2 border-zinc-200 dark:border-zinc-800"
          >
            <div className="absolute w-10 h-10 bg-white dark:bg-zinc-900 border-2 border-blue-600 rounded-full -left-[21px] top-0 flex items-center justify-center text-blue-600 shadow-md">
              <FaBriefcase size={16} />
            </div>
            <div className="card">
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                {exp.duration}
              </span>
              <h3 className="text-xl font-bold mt-1">{exp.role}</h3>
              <p className="text-lg font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                {exp.company}
              </p>
              <p className="text-zinc-600 dark:text-zinc-400">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
