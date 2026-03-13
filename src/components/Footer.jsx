import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const socialLinks = [
    { icon: <FaGithub />, link: "https://github.com/Suryaprakash-raj", color: "hover:text-white hover:bg-zinc-800" },
    { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/surya-prakash-r-835544325", color: "hover:text-white hover:bg-blue-600" },
    { icon: <FaTwitter />, link: "#", color: "hover:text-white hover:bg-sky-500" },
    { icon: <FaInstagram />, link: "#", color: "hover:text-white hover:bg-pink-600" },
  ];

  return (
    <footer className="relative py-12 overflow-hidden border-t border-white/10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h3 className="text-3xl font-bold gradient-text italic mb-2 tracking-tighter">Surya Prakash R</h3>
            <p className="text-zinc-500 dark:text-zinc-400 font-mono text-sm uppercase tracking-widest">
              Building the future with MERN Stack
            </p>
          </motion.div>

          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ y: -5 }}
                className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl transition-all duration-300 ${social.color}`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5">
          <p className="text-zinc-500 dark:text-zinc-500 text-sm font-medium">
            © 2026 <span className="text-blue-600">Surya Prakash R</span>. All rights reserved.
          </p>
          
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service"].map((item, i) => (
              <a key={i} href="#" className="text-sm text-zinc-500 hover:text-blue-600 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;