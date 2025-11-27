import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12"></div>

          <div className="glass-card rounded-2xl p-8 md:p-12">
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed mb-6"
            >
              I’m a passionate Full Stack Developer specializing in building secure, scalable, and high-performance web applications. I work with both MERN Stack (MongoDB, Express.js, React.js, Node.js) and .NET (C#), giving me strong versatility across modern frontend and backend technologies.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-muted-foreground leading-relaxed mb-6"
            >
              I enjoy crafting clean UI experiences, designing efficient APIs, and solving real-world problems through technology. I have hands-on experience developing phishing awareness platforms, e-commerce systems, cybersecurity assessment tools, and employee management solutions.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              I’m also skilled in machine learning fundamentals, trained through IBM SkillsBuild and SAP Code Unnati programs, and have built AI-powered solutions like intelligent chatbots and recommendation systems.

              I strongly believe in continuous learning, writing clean code, and delivering products that create real impact.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
