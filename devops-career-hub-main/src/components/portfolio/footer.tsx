import { Linkedin, Mail, Github } from "lucide-react";

const Footer = () => (
  <footer className="bg-card border-t border-border py-8">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} IT Operations & QA Professional. All rights reserved.
      </p>
      <div className="flex items-center gap-4">
        <a href="mailto:your.email@example.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Email">
          <Mail className="h-5 w-5" />
        </a>
        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
          <Linkedin className="h-5 w-5" />
        </a>
        <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
          <Github className="h-5 w-5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
