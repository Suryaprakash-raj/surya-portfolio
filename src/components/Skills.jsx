import { motion } from "framer-motion";
import { 
  FaJs, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaDatabase
} from "react-icons/fa";
import { SiExpress, SiMongodb } from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "React.js", level: 90, icon: <FaReact className="text-[#61DBFB]" />, color: "from-[#61DBFB] to-blue-600" },
    { name: "Node.js", level: 85, icon: <FaNodeJs className="text-[#68A063]" />, color: "from-[#68A063] to-green-700" },
    { name: "JavaScript", level: 95, icon: <FaJs className="text-[#F7DF1E]" />, color: "from-[#F7DF1E] to-yellow-600" },
    { name: "MongoDB", level: 80, icon: <SiMongodb className="text-[#47A248]" />, color: "from-[#47A248] to-green-600" },
    { name: "Express.js", level: 85, icon: <SiExpress className="text-zinc-400" />, color: "from-zinc-400 to-zinc-600" },
    { name: "HTML", level: 95, icon: <FaHtml5 className="text-[#E34F26]" />, color: "from-[#E34F26] to-orange-600" },
    { name: "CSS", level: 90, icon: <FaCss3Alt className="text-[#1572B6]" />, color: "from-[#1572B6] to-blue-600" },
    { name: "SQL", level: 70, icon: <FaDatabase className="text-[#336791]" />, color: "from-[#336791] to-blue-800" },
  ];

  return (
    <section id="skills" className="section relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] -z-10"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass-card p-6 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{skill.name}</h3>
              </div>
              <span className="text-blue-400 font-mono font-bold">{skill.level}%</span>
            </div>
            
            <div className="h-3 w-full bg-zinc-200/10 dark:bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative shadow-[0_0_15px_rgba(0,0,0,0.1)]`}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1 }}
        className="mt-16 flex flex-wrap justify-center gap-6"
      >
        {["Problem Solving", "Teamwork", "Agile", "Communication"].map((soft, i) => (
          <span key={i} className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-400 font-medium hover:bg-blue-600/10 hover:text-blue-400 hover:border-blue-600/30 transition-all duration-300 cursor-default">
            {soft}
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;