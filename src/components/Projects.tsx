import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "AWT",
    description: "As Full Stack Developer Built a multi-tenant Phishing Awareness Training (AWT) platform using React, Tailwind CSS, .NET (C#), SQL, and Google Apps Script, featuring role-based Super Admin & Company Admin control, real-time email open/click tracking, automated phishing-to-training redirection, custom awareness content management, and complete cross-company analytics visibility.",
    tags: ["React", "Tailwind CSS", ".NET(c#)", "SQL", "AppScript"],
    image: "/images/project_awt.png",
    github: "https://github.com/CSUsoc/AWT-Product",
    live: "https://awtportal.cybersecurityumbrella.com/"
  },
  {
    title: "Cyber Security Website",
    description: "Worked on the official CSU website using React.js and TypeScript, developing scalable, high-performance, and fully type-safe UI components for a production-level application.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    image: "/images/CSU_Website.png",
    github: "https://github.com/not_found",
    live: "https://www.cybersecurityumbrella.com/"
  },
  {
    title: "Employee Mangment System",
    description: "Developed a web-based system to manage employee details and payroll processes with secure authentication, CRUD operations, and realtime data visualization.",
    tags: ["React", "Tailwind CSS","Node.js","Express.js", "MongoDB"],
    image: "/images/EMS.png",
    github: "https://github.com/dhruvit1204/Employee-Management-System",
    live: "Coming Soon"
  },
  {
    title: "Shop Hub E-Commerce Website ",
    description: "Built a full-featured e-commerce platform using React, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB with OTP-based authentication, dynamic product filtering, secure RESTful APIs, interactive user dashboards, and automated order notifications.",
    tags: ["React.js", "TypeScript","Node.js","Express.js", "MongoDB"],
    image: "/images/ShopHub.png",
    github: "https://github.com/dhruvit1204/Shop-hub",
    live: "Coming Soon"
  }
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card rounded-2xl overflow-hidden hover:glow-cyan transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform hover:scale-110 duration-500"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <Button 
                      variant="default" 
                      size="sm"
                      className="flex items-center gap-2"
                      asChild
                    >
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="flex items-center gap-2"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
