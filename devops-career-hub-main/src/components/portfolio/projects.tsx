import { motion } from "framer-motion";
import { FlaskConical, Headset, Rocket } from "lucide-react";

const projects = [
  {
    title: "Salesforce Manual Testing Project",
    icon: FlaskConical,
    desc: "Comprehensive manual testing of Salesforce applications including functional, regression, and integration testing with detailed test case documentation.",
  },
  {
    title: "PayPal Operations Support Project",
    icon: Headset,
    desc: "24/7 production support for PayPal operations leveraging Linux, UC4 scheduling, and ServiceNow for incident management and SLA compliance.",
  },
  {
    title: "DevOps Practice Projects",
    icon: Rocket,
    desc: "Hands-on CI/CD pipeline setup, Docker containerization, and cloud lab exercises across AWS, Azure, and GCP environments.",
  },
];

const Projects = () => (
  <section id="projects" className="bg-muted/30">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Key Engagements</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="glass-card group"
          >
            <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <p.icon className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-bold text-foreground mb-2">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
