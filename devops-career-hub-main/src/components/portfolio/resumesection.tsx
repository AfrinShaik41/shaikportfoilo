import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const ResumeSection = () => (
  <section id="resume" className="bg-muted/30">
    <div className="section-container text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <FileText className="h-8 w-8 text-primary" />
        </div>
        <h2 className="section-title text-center">Resume</h2>
        <p className="section-subtitle text-center">Download my detailed resume for a comprehensive overview of my experience.</p>

        <a
          href="/assets/resume.pdf"
          download="Shaik_Mohammed_Sandhani_Resume.pdf"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold shadow-[0_0_20px_hsl(195_100%_50%/0.3)] hover:shadow-[0_0_30px_hsl(195_100%_50%/0.5)] transition-all duration-300 hover:brightness-110"
        >
          <Download className="h-5 w-5" />
          Download Resume (PDF)
        </a>
      </motion.div>
    </div>
  </section>
);

export default ResumeSection;
