import { motion } from "framer-motion";
import { Briefcase, Code, Server } from "lucide-react";

const highlights = [
  { icon: Briefcase, label: "3.6 Years Experience" },
  { icon: Code, label: "QA & Manual Testing" },
  { icon: Server, label: "IT Operations & DevOps" },
];

const About = () => (
  <section id="about" className="bg-background">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Professional Background</p>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card flex items-center gap-4 group"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <h.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="font-semibold text-foreground">{h.label}</span>
            </motion.div>
          ))}
        </div>

        <p className="text-muted-foreground leading-relaxed max-w-3xl text-base md:text-lg">
          Results-driven IT professional with experience in Manual Testing, Operational Support,
          and DevOps fundamentals. Began career in Salesforce Manual Testing, followed by enterprise
          operations support. Strong in Linux troubleshooting, UC4 job scheduling, ServiceNow ITSM
          processes, and currently upskilling in Multicloud DevOps.
        </p>
      </motion.div>
    </div>
  </section>
);

export default About;
