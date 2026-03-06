import { motion } from "framer-motion";
import { Briefcase, BookOpen } from "lucide-react";

interface Role {
  title: string;
  client?: string;
  duration: string;
  icon: typeof Briefcase;
  current?: boolean;
  bullets: string[];
}

const roles: Role[] = [
  {
    title: "Manual Test Engineer – Salesforce",
    duration: "1 Year",
    icon: Briefcase,
    bullets: [
      "Manual test execution and defect tracking",
      "Test case creation and regression testing",
      "Collaboration with development teams",
    ],
  },
  {
    title: "Operations Support Engineer",
    client: "PayPal",
    duration: "2 Years",
    icon: Briefcase,
    bullets: [
      "24/7 production support",
      "Linux command-line troubleshooting",
      "UC4 (Automic) job monitoring and scheduling",
      "ServiceNow incident, problem, and change management",
      "SLA and system monitoring",
    ],
  },
  {
    title: "Multicloud DevOps – Learning & Hands-On Practice",
    duration: "Ongoing",
    icon: BookOpen,
    current: true,
    bullets: [
      "AWS, Azure, GCP fundamentals",
      "CI/CD pipelines",
      "Docker and Kubernetes basics",
      "Infrastructure as Code concepts",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="bg-muted/30">
    <div className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">Professional Journey</p>
      </motion.div>

      <div className="relative">
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

        <div className="space-y-10">
          {roles.map((role, i) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              className="relative pl-12 md:pl-16"
            >
              {/* Glowing timeline dot */}
              <div className="absolute left-2.5 md:left-4.5 top-1">
                <div className={`h-4 w-4 rounded-full border-2 ${
                  role.current ? "bg-accent border-accent" : "bg-primary border-primary"
                }`} />
                <div className={`absolute inset-0 h-4 w-4 rounded-full animate-pulse-glow ${
                  role.current ? "bg-accent/30" : "bg-primary/30"
                } blur-sm`} />
              </div>

              <div className="glass-card">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-foreground text-lg">{role.title}</h3>
                    {role.client && (
                      <span className="text-sm text-primary font-medium">Client: {role.client}</span>
                    )}
                  </div>
                  <span className="text-xs font-mono bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                    {role.duration}
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {role.bullets.map((b) => (
                    <li key={b} className="text-muted-foreground text-sm flex gap-2">
                      <span className="text-primary mt-0.5">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
