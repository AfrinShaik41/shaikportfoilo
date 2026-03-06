import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center overflow-hidden"
    style={{ background: "var(--hero-gradient)" }}
  >
    {/* Animated gradient orbs */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-pulse-glow" />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-accent/5 blur-3xl animate-pulse-glow"
        style={{ animationDelay: "1.5s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/3 blur-[120px]" />
    </div>

    {/* Grid background */}
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage:
          "radial-gradient(circle, hsl(195 100% 50%) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />

    <div className="section-container text-foreground w-full relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl"
      >
        {/* Welcome Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-sm font-mono tracking-[0.25em] uppercase mb-6 text-primary"
        >
          Welcome to my portfolio
        </motion.p>

        {/* NAME */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-4 glow-text"
        >
          Sandhani Shaik
        </motion.h1>

        {/* ROLE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="text-2xl md:text-3xl font-semibold text-primary mb-6"
        >
          IT Operations & QA Professional
        </motion.h2>

        {/* TAGLINE */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl md:text-2xl font-medium text-primary mb-6"
        >
          Multicloud DevOps Enthusiast
        </motion.p>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl mb-10"
        >
          IT professional with 3.6 years of experience in Manual Testing,
          Application Support, and IT Operations with hands-on exposure to
          Salesforce, PayPal operational support, Linux, UC4, ServiceNow, and
          Multicloud DevOps.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="/assets/resume.pdf"
            download="Shaik_Mohammed_Sandhani_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold shadow-[0_0_20px_hsl(195_100%_50%/0.3)] hover:shadow-[0_0_30px_hsl(195_100%_50%/0.5)] transition-all duration-300 hover:brightness-110"
          >
            <Download className="h-5 w-5" />
            Download Resume
          </a>
          <a
  href="/assets/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary text-primary hover:bg-primary/10 transition"
>
  View Resume
</a>

          <a href="#contact">
            <Button
              size="lg"
              variant="outline"
              className="gap-2 font-semibold border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary/50"
            >
              <Mail className="h-5 w-5" />
              Contact Me
            </Button>
          </a>
        </motion.div>
      </motion.div>
    </div>

    {/* Bottom fade */}
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
  </section>
);

export default Hero;