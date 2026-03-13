import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub, FaPaperPlane, FaCheckCircle } from "react-icons/fa";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "suryaprakashrtech@gmail.com",
      link: "mailto:suryaprakashrtech@gmail.com",
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      icon: <FaPhoneAlt />,
      label: "Phone",
      value: "+91 9600919516",
      link: "tel:+919600919516",
      color: "text-green-500",
      bg: "bg-green-500/10"
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      value: "Surya Prakash R",
      link: "https://www.linkedin.com/in/surya-prakash-r-835544325",
      color: "text-blue-700",
      bg: "bg-blue-700/10"
    },
  ];

  return (
    <section id="contact" className="section relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/5 rounded-full blur-[150px] -z-10"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start max-w-6xl mx-auto">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="glass-card p-8">
            <h3 className="text-2xl font-bold mb-6 uppercase tracking-wider text-white">Contact Information</h3>
            <p className="text-zinc-200 mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-6 group"
                >
                  <div className={`w-14 h-14 ${info.bg} ${info.color} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-all duration-300 shadow-lg border border-white/10`}>
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400 font-mono uppercase tracking-widest mb-1">
                      {info.label}
                    </p>
                    <p className="text-white font-bold group-hover:text-blue-400 transition-colors break-all">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <h4 className="font-bold mb-4 uppercase tracking-tighter text-zinc-400">Follow Me</h4>
              <div className="flex gap-4">
                {[
                  { icon: <FaGithub />, link: "https://github.com/Suryaprakash-raj" },
                  { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/surya-prakash-r-835544325" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.link} 
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-blue-600 hover:text-white transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-3"
        >
          <div className="glass-card p-8 md:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-blue-600/10 transition-colors"></div>
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 relative text-white"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-mono uppercase tracking-widest mb-2 text-zinc-300">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:border-blue-600/50 outline-hidden transition-all duration-300 backdrop-blur-sm text-white"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-mono uppercase tracking-widest mb-2 text-zinc-300">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:border-blue-600/50 outline-hidden transition-all duration-300 backdrop-blur-sm text-white"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-mono uppercase tracking-widest mb-2 text-zinc-300">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:border-blue-600/50 outline-hidden transition-all duration-300 backdrop-blur-sm text-white"
                      placeholder="Inquiry about Project"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-mono uppercase tracking-widest mb-2 text-zinc-300">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows="5"
                      className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:border-blue-600/50 outline-hidden transition-all duration-300 backdrop-blur-sm resize-none text-white"
                      placeholder="Tell me more about your project..."
                      required
                    ></textarea>
                  </div>

                  <motion.button 
                    type="submit" 
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02, translateY: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full btn-primary py-4 flex items-center justify-center gap-3 text-lg font-bold group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        Send Message 
                        <FaPaperPlane className="text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    <FaCheckCircle className="text-7xl text-green-500 mb-6" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tighter uppercase">Message Sent!</h3>
                  <p className="text-zinc-300 max-w-xs leading-relaxed">
                    Thank you for reaching out. I'll get back to you as soon as possible!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 text-blue-400 font-bold uppercase tracking-widest text-sm hover:underline"
                  >
                    Send another message
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;