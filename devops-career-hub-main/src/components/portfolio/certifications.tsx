import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certifications = [
  {
    title: "Best Employee Award – 2024",
    desc: "Recognized for outstanding performance and dedication in operational support.",
  },
  {
    title: "Best Employee Award – 2025",
    desc: "Awarded for consistent excellence in client support and service delivery.",
  },
  {
    title: "DevOps Certification",
    desc: "Certified in DevOps fundamentals including CI/CD, automation, and cloud practices.",
  },
  {
    title: "Multi-Cloud Learning",
    desc: "Hands-on experience with Linux, UC4 automation, and ServiceNow in cloud environments.",
  },
];

const Certifications = () => (
  <section id="certifications" className="bg-background py-16">
    <div className="section-container">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Certifications & Achievements</h2>
        <p className="section-subtitle">
          Professional Recognition & Technical Certifications
        </p>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="glass-card p-6 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -8, scale: 1.05 }}
            >
              <div className="h-14 w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Award className="h-7 w-7 text-accent" />
              </div>

              <h3 className="font-semibold text-foreground mb-2">
                {cert.title}
              </h3>

              <p className="text-muted-foreground text-sm">
                {cert.desc}
              </p>
            </motion.div>
          ))}

        </div>

      </motion.div>
    </div>
  </section>
);

export default Certifications;