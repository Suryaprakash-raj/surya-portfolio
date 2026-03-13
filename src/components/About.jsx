import { motion } from "framer-motion";
import { FaGraduationCap, FaUser } from "react-icons/fa";

const About = () => {
  const education = [
    {
      degree: "BE Computer Science",
      institution: "Builders Engineering College",
      duration: "2022 – 2025",
    },
    {
      degree: "Diploma Computer Science",
      institution: "Konghu Velalar Polytechnic College",
      duration: "2019 – 2022",
    },
    {
      degree: "10TH",
      institution: "Government High School",
      duration: "2018 – 2019",
    },
  ];

  return (
    <section id="about" className="section relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-[100px] -z-10"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          About <span className="gradient-text">Me</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-8 md:p-10"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-600/10 rounded-xl text-blue-400">
              <FaUser size={24} />
            </div>
            <h3 className="text-2xl font-bold uppercase tracking-wider text-white">Who I Am</h3>
          </div>
          <p className="text-zinc-200 mb-6 text-lg leading-relaxed">
            I am a dedicated <span className="text-blue-400 font-semibold">MERN Stack Developer</span> with a strong foundation in computer science. 
            I enjoy building scalable web applications and solving complex problems with clean and efficient code.
          </p>
          <p className="text-zinc-200 mb-6 text-lg leading-relaxed">
            My journey in tech started during my diploma, where I fell in love with coding. 
            Since then, I've been constantly learning and improving my skills in modern web technologies, 
            focusing on creating seamless user experiences.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h4 className="text-3xl font-bold text-blue-600">Fresher</h4>
              <p className="text-sm text-zinc-500 uppercase tracking-tighter">Years Experience</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <h4 className="text-3xl font-bold text-purple-600">3</h4>
              <p className="text-sm text-zinc-500 uppercase tracking-tighter">Projects Done</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-8 md:p-10"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-purple-600/10 rounded-xl text-purple-600">
              <FaGraduationCap size={24} />
            </div>
            <h3 className="text-2xl font-bold uppercase tracking-wider">Education</h3>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-8 border-l-2 border-blue-600/30"
              >
                <div className="absolute w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full -left-[9px] top-1 shadow-lg shadow-blue-500/50"></div>
                <h4 className="text-xl font-bold mb-1">{edu.degree}</h4>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">{edu.institution}</p>
                <p className="text-sm text-zinc-500 font-mono">{edu.duration}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;