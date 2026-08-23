export type Language = "en" | "de";
export type Localized = Record<Language, string>;
export type Project = { id: string; slug: string; title: Localized; summary: Localized; details: Localized; tech: string[]; status: "published" | "upcoming"; progress: number; featured?: boolean };
export type SiteContent = {
  profile: { name: string; role: Localized; eyebrow: Localized; intro: Localized; about: Localized; email: string; location: string; availability: Localized };
  skills: { id: string; name: string; short: string; detail: Localized }[];
  projects: Project[];
  education: { id: string; school: string; degree: Localized; period: string; detail: Localized }[];
  socials: { github: string; linkedin: string };
};
export const defaultContent: SiteContent = {
  profile: {
    name: "Abdullah Al Mamun",
    role: { en: "DevOps & Cloud Engineer", de: "DevOps- & Cloud-Ingenieur" },
    eyebrow: { en: "DEVOPS • CLOUD • AUTOMATION", de: "DEVOPS • CLOUD • AUTOMATISIERUNG" },
    intro: { en: "I build reliable infrastructure and automate the path from code to production.", de: "Ich entwickle zuverlässige Infrastruktur und automatisiere den Weg vom Code bis zur Produktion." },
    about: { en: "Applied Computer Science student in Germany focused on cloud infrastructure, automation and reliable software delivery. I enjoy turning repeatable manual work into clean, documented systems.", de: "Student der Angewandten Informatik in Deutschland mit Fokus auf Cloud-Infrastruktur, Automatisierung und zuverlässige Softwarebereitstellung." },
    email: "imtiazalmamun@gmail.com", location: "Germany",
    availability: { en: "Available for working student & internship roles", de: "Verfügbar für Werkstudentenstellen & Praktika" },
  },
  skills: [
    { id: "linux", name: "Linux", short: "LX", detail: { en: "Administration & shell", de: "Administration & Shell" } },
    { id: "docker", name: "Docker", short: "DK", detail: { en: "Containers & Compose", de: "Container & Compose" } },
    { id: "aws", name: "AWS", short: "AWS", detail: { en: "Cloud foundations", de: "Cloud-Grundlagen" } },
    { id: "git", name: "Git", short: "GIT", detail: { en: "Version control", de: "Versionskontrolle" } },
    { id: "actions", name: "GitHub Actions", short: "CI", detail: { en: "CI/CD workflows", de: "CI/CD-Workflows" } },
    { id: "python", name: "Python", short: "PY", detail: { en: "Automation scripts", de: "Automatisierungsskripte" } },
  ],
  projects: [
    { id: "cloud-deploy", slug: "automated-cloud-deployment", title: { en: "Automated Cloud Deployment", de: "Automatisiertes Cloud-Deployment" }, summary: { en: "A repeatable delivery workflow for a containerized service.", de: "Ein reproduzierbarer Delivery-Workflow für einen containerisierten Service." }, details: { en: "A practical DevOps case study covering containerization, automated testing, image builds and a deployment workflow. The project focuses on reproducibility, clear documentation and safe delivery steps.", de: "Eine praktische DevOps-Fallstudie zu Containerisierung, automatisierten Tests, Image-Builds und einem Deployment-Workflow." }, tech: ["Docker", "GitHub Actions", "Linux", "AWS"], status: "published", progress: 100, featured: true },
    { id: "observability", slug: "observability-stack", title: { en: "Observability Starter Stack", de: "Observability Starter Stack" }, summary: { en: "Metrics, dashboards and service-health visibility.", de: "Metriken, Dashboards und Einblick in den Servicezustand." }, details: { en: "A learning project that brings service metrics, dashboards and alerting concepts into one documented local environment.", de: "Ein Lernprojekt, das Service-Metriken, Dashboards und Alerting-Konzepte in einer dokumentierten lokalen Umgebung vereint." }, tech: ["Prometheus", "Grafana", "Docker"], status: "published", progress: 100 },
    { id: "iac-lab", slug: "infrastructure-as-code-lab", title: { en: "Infrastructure as Code Lab", de: "Infrastructure-as-Code-Lab" }, summary: { en: "Reusable cloud environments with a clean review workflow.", de: "Wiederverwendbare Cloud-Umgebungen mit sauberem Review-Workflow." }, details: { en: "An upcoming lab for provisioning cloud resources through reviewed, repeatable configuration and automated checks.", de: "Ein geplantes Lab zur Bereitstellung von Cloud-Ressourcen durch geprüfte, reproduzierbare Konfiguration." }, tech: ["Terraform", "AWS", "GitHub Actions"], status: "upcoming", progress: 45 },
    { id: "k8s-path", slug: "kubernetes-deployment-path", title: { en: "Kubernetes Deployment Path", de: "Kubernetes Deployment Path" }, summary: { en: "From a local container to a monitored cluster workload.", de: "Vom lokalen Container zum überwachten Cluster-Workload." }, details: { en: "A planned end-to-end deployment exercise covering manifests, health checks, configuration and basic observability.", de: "Eine geplante End-to-End-Deployment-Übung mit Manifesten, Health Checks, Konfiguration und grundlegender Observability." }, tech: ["Kubernetes", "Docker", "Linux"], status: "upcoming", progress: 20 },
  ],
  education: [
    { id: "hs-sm", school: "Hochschule Schmalkalden", degree: { en: "M.Sc. Applied Computer Science", de: "M.Sc. Angewandte Informatik" }, period: "2025 — Present", detail: { en: "25+ ECTS completed • Germany", de: "25+ ECTS abgeschlossen • Deutschland" } },
    { id: "su", school: "Sonargaon University", degree: { en: "Computer Science & Engineering", de: "Computer Science & Engineering" }, period: "2023 — 2024", detail: { en: "Foundations in programming, mathematics and software engineering", de: "Grundlagen in Programmierung, Mathematik und Software Engineering" } },
  ],
  socials: { github: "https://github.com/", linkedin: "https://www.linkedin.com/in/abdu11ahalmamun" },
};
export const uiCopy = {
  en: { nav: ["About", "Skills", "Projects", "Education", "Contact"], download: "Download CV", viewProjects: "View projects", about: "About me", aboutLead: "Building the systems behind reliable software.", skills: "Skills", skillsLead: "A growing toolkit for shipping with confidence.", ringHint: "Hover to pause", projects: "Selected projects", projectsLead: "Practical work, documented as clear case studies.", details: "View details", upcoming: "Upcoming projects", upcomingLead: "What I’m actively learning and building next.", education: "Education", contact: "Let’s build something reliable.", contactLead: "I’m open to DevOps working-student and internship opportunities in Germany.", name: "Your name", email: "Email address", message: "Your message", send: "Send message", sending: "Sending…", sent: "Message received — thank you.", admin: "Admin", current: "Current", planned: "Planned", close: "Close", theme: "Toggle theme", language: "Switch language" },
  de: { nav: ["Über mich", "Skills", "Projekte", "Ausbildung", "Kontakt"], download: "Lebenslauf", viewProjects: "Projekte ansehen", about: "Über mich", aboutLead: "Ich entwickle die Systeme hinter zuverlässiger Software.", skills: "Kenntnisse", skillsLead: "Ein wachsendes Toolkit für zuverlässige Softwarebereitstellung.", ringHint: "Hover zum Pausieren", projects: "Ausgewählte Projekte", projectsLead: "Praktische Arbeit als klare Fallstudien dokumentiert.", details: "Details ansehen", upcoming: "Kommende Projekte", upcomingLead: "Was ich als Nächstes lerne und entwickle.", education: "Ausbildung", contact: "Lassen Sie uns etwas Zuverlässiges entwickeln.", contactLead: "Ich suche Werkstudentenstellen und Praktika im DevOps-Bereich in Deutschland.", name: "Ihr Name", email: "E-Mail-Adresse", message: "Ihre Nachricht", send: "Nachricht senden", sending: "Wird gesendet…", sent: "Nachricht erhalten — vielen Dank.", admin: "Admin", current: "Aktuell", planned: "Geplant", close: "Schließen", theme: "Theme wechseln", language: "Sprache wechseln" },
};
