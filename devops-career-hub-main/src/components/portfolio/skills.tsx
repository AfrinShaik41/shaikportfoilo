import { motion } from "framer-motion";
import { TestTube, Server, Cloud } from "lucide-react";

const categories = [
  {
    title: "Testing",
    icon: TestTube,
    skills: ["Manual Testing", "Test Case Design", "Regression Testing", "Salesforce Testing"],
  },
  {
    title: "Operations & Support",
    icon: Server,
    skills: ["Linux Commands", "UC4 / Automic Scheduling", "ServiceNow (ITSM)", "Production Support", "Monitoring & Troubleshooting"],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: ["AWS (Basics)", "Azure (Basics)", "GCP (Basics)", "CI/CD Concepts", "Docker", "Kubernetes", "Git"],
  },
];

const Skills = () => (
  <section id="skills" className="bg-background">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Technical Competencies</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="glass-card group"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <cat.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-bold text-foreground">{cat.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((s) => (
                <span
                  key={s}
                  className="text-sm px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-medium border border-border hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
