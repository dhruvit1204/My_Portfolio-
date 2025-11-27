import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Cyber Security Umbrella",
    duration: "03/2025 - Present",
    description: "Gained hands-on experience in full-stack development, working with modern web technologies including React.js, Node.js, .NET, Express.js, and MongoDB. Strengthened skills in responsive UI development, API integration, and scalable application design.",
    achievements: [
       "Worked on multiple real-world projects, including AWT Platform, ShopHub E-Commerce, GAP Cybersecurity Assessment, and CSU Official Website",
      "Improved proficiency in JavaScript, TypeScript, C#, SQL, and RESTful API development",
       "Collaborated with development teams to build secure, optimized, and user-friendly web applications"

    ]
  },
  {
    title: "Web Developer Intern",
  company: "Decode X",
  duration: "3 Months",
  description: "Gained practical experience in building responsive web interfaces using HTML, CSS, and JavaScript while working in a collaborative development environment.",
  achievements: [
    "Improved core frontend skills through real-world project development",
    "Worked on enhancing UI/UX, page responsiveness, and interactive components",
    "Strengthened understanding of the complete web development lifecycle"
  ]
},
{
  title: " AI Intern",
  company: "IBM SkillsBuild",
  duration: "Summer 2024",
  description: "Learned and applied machine learning concepts including supervised learning, unsupervised learning, and natural language processing using Python and IBM Watson tools.",
  achievements: [
    "Worked on the 'Movie Recommendation Bot' using IBM Watson Assistant",
    "Gained hands-on experience with data preprocessing, model training, and evaluation",
    "Enhanced skills in Python, NLP techniques, and AI workflow implementation"
  ]
}
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="glass-card rounded-2xl p-8 hover:glow-purple transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-2">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <Briefcase className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-secondary">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">{exp.duration}</span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">{exp.description}</p>

                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1">▸</span>
                      <span className="text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
