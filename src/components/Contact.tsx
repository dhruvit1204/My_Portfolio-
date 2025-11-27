// import { motion } from "framer-motion";
// import { useInView } from "framer-motion";
// import { useRef, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Github, Linkedin, Mail, Send } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// const Contact = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });
//   const { toast } = useToast();
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: ""
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     toast({
//       title: "Message Sent!",
//       description: "Thank you for reaching out. I'll get back to you soon!",
//     });
//     setFormData({ name: "", email: "", message: "" });
//   };

  

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   return (
//     <section id="contact" className="py-20 px-6">
//       <div className="container mx-auto max-w-4xl">
//         <motion.div
//           ref={ref}
//           initial={{ opacity: 0, y: 50 }}
//           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
//             Get In <span className="gradient-text">Touch</span>
//           </h2>
          
//           <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12"></div>

//           <div className="grid md:grid-cols-2 gap-12">
//             {/* Contact Form */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="glass-card rounded-2xl p-8"
//             >
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div>
//                   <label htmlFor="name" className="block text-sm font-medium mb-2">
//                     Name
//                   </label>
//                   <Input
//                     id="name"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     placeholder="Your Name"
//                     required
//                     className="bg-muted/50"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="email" className="block text-sm font-medium mb-2">
//                     Email
//                   </label>
//                   <Input
//                     id="email"
//                     name="email"
//                     type="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     placeholder="Enter your email"
//                     required
//                     className="bg-muted/50"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="message" className="block text-sm font-medium mb-2">
//                     Message
//                   </label>
//                   <Textarea
//                     id="message"
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     placeholder="Your message..."
//                     required
//                     rows={5}
//                     className="bg-muted/50 resize-none"
//                   />
//                 </div>

//                 <Button 
//                   type="submit" 
//                   className="w-full flex items-center justify-center gap-2"
//                   size="lg"
//                 >
//                   <Send className="w-4 h-4" />
//                   Send Message
//                 </Button>
//               </form>
//             </motion.div>

//             {/* Contact Info */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//               className="flex flex-col justify-center space-y-8"
//             >
//               <div>
//                 <h3 className="text-2xl font-bold mb-4">Let's Connect!</h3>
//                 <p className="text-muted-foreground">
//                   I'm always open to discussing new projects, creative ideas, or 
//                   opportunities to be part of your visions. Feel free to reach out!
//                 </p>
//               </div>

//               <div className="space-y-4">
//                 <h4 className="text-lg font-semibold">Find me on</h4>
//                 <div className="flex gap-4">
//                   <a 
//                     href="https://github.com/dhruvit1204" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="p-4 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan flex items-center gap-3 flex-1"
//                   >
//                     <Github className="w-6 h-6" />
//                     <span className="font-medium">GitHub</span>
//                   </a>
//                 </div>
                
//                 <div className="flex gap-4">
//                   <a 
//                     href="https://www.linkedin.com/in/dhruvit-gadara" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="p-4 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan flex items-center gap-3 flex-1"
//                   >
//                     <Linkedin className="w-6 h-6" />
//                     <span className="font-medium">LinkedIn</span>
//                   </a>
//                 </div>

//                 <div className="flex gap-4">
//                   <a 
//                     href="mailto:dhruvitgadara04@gmail.com"
//                     className="p-4 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan flex items-center gap-3 flex-1"
//                   >
//                     <Mail className="w-6 h-6" />
//                     <span className="font-medium">Email</span>
//                   </a>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser"; // ✅ EmailJS added

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false); // ✅ loading state

  // ✅ EmailJS integrated
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_yv7nlu3",       // ✅ Your Service ID
        "template_plzsq6j",      // ✅ Your Template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          time: new Date().toLocaleString() // Required for your template
        },
        "2Ln0bBYKSLVROFoUO"      // ✅ Your Public Key
      )
      .then(
        () => {
          toast({
            title: "Message Sent!",
            description: "Thank you for reaching out. I'll get back to you soon!",
          });

          setFormData({ name: "", email: "", message: "" });
          setLoading(false);
        },
        (error) => {
          toast({
            title: "Failed to Send",
            description: "Something went wrong. Please try again.",
          });

          console.error("EmailJS Error:", error);
          setLoading(false);
        }
      );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-card rounded-2xl p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="bg-muted/50"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="bg-muted/50"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    required
                    rows={5}
                    className="bg-muted/50 resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full flex items-center justify-center gap-2"
                  size="lg"
                  disabled={loading}
                >
                  <Send className="w-4 h-4" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col justify-center space-y-8"
            >
              <div>
                <h3 className="text-2xl font-bold mb-4">Let's Connect!</h3>
                <p className="text-muted-foreground">
                  I'm always open to discussing new projects, creative ideas, or 
                  opportunities to be part of your visions. Feel free to reach out!
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold">Find me on</h4>

                <a 
                  href="https://github.com/dhruvit1204" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan flex items-center gap-3 flex-1"
                >
                  <Github className="w-6 h-6" />
                  <span className="font-medium">GitHub</span>
                </a>

                <a 
                  href="https://www.linkedin.com/in/dhruvit-gadara" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan flex items-center gap-3 flex-1"
                >
                  <Linkedin className="w-6 h-6" />
                  <span className="font-medium">LinkedIn</span>
                </a>

                <a 
                  href="mailto:dhruvitgadara04@gmail.com"
                  className="p-4 glass-card rounded-lg hover:bg-primary/10 transition-all hover:scale-110 glow-cyan flex items-center gap-3 flex-1"
                >
                  <Mail className="w-6 h-6" />
                  <span className="font-medium">Email</span>
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
