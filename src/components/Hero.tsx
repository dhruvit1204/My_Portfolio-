import { motion } from "framer-motion";
import profileImage from "@/assets/profile.jpg";
import { Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              {/* Animated RGB Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-primary animate-spin-slow blur-md opacity-75"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-primary animate-spin-slow"></div>
              
              {/* Profile Image */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-background">
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center md:text-left"
          >
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-5xl md:text-7xl font-bold mb-4"
            >
              <span className="gradient-text">Dhruvit Gadara</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="text-2xl md:text-3xl text-primary font-semibold mb-6"
            >
              Full Stack Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="text-lg text-muted-foreground mb-8 max-w-lg"
            >
             Full Stack Developer skilled in MERN and .NET (C#), with hands-on experience in building responsive, secure, and high-performance web
applications. Proficient in RESTful APIs, database management, and clean, scalable code development. Passionate about creating innovative
digital solutions and continuously improving technical expertise.

            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.1 }}
              className="flex gap-4 justify-center md:justify-start"
            >
              <a 
                href="https://github.com/dhruvit1204" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/dhruvit-gadara" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a 
                href="mailto:dhruvitgadara04@gmail.com"
                className="p-3 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan"
              >
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
