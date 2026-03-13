import { motion } from "framer-motion";

const AnimatedBackground = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-[#020617]"
    >
      {/* Aurora Mesh Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#020617] via-[#1e1b4b] to-[#020617]"></div>

      {/* Vibrant Aurora Blob 1 - Cyan/Blue */}
      <motion.div
        animate={{
          x: [-100, 100, -100],
          y: [-50, 50, -50],
          scale: [1, 1.5, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-cyan-500/20 rounded-full blur-[140px]"
      />

      {/* Vibrant Aurora Blob 2 - Purple/Pink */}
      <motion.div
        animate={{
          x: [100, -100, 100],
          y: [50, -50, 50],
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -bottom-[20%] -right-[10%] w-[70%] h-[70%] bg-purple-600/20 rounded-full blur-[140px]"
      />

      {/* Accent Blob 3 - Deep Pink/Orange for "Attractive" pop */}
      <motion.div
        animate={{
          x: [-50, 50, -50],
          y: [100, -100, 100],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] left-[30%] w-[40%] h-[40%] bg-pink-500/20 rounded-full blur-[120px]"
      />

      {/* Floating Sparkles/Particles Effect */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: 0 
          }}
          animate={{
            y: [null, "-20%"],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 10,
          }}
          className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
        />
      ))}

      {/* Subtle Noise Texture for premium feel */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none bg-[url('https://res.cloudinary.com/dzv9rxvcl/image/upload/v1672260544/noise_t6u6u6.png')]"></div>
      
      {/* Dark Overlay to ensure readability */}
      <div className="absolute inset-0 bg-black/10 dark:bg-black/40 backdrop-blur-[1px]"></div>
    </motion.div>
  );
};

export default AnimatedBackground;