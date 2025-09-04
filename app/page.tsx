"use client"

import { useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image";
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, ExternalLink, Menu, X, Globe } from "lucide-react"

const texts = {
  es: {
    nav: {
      home: "Inicio",
      projects: "Proyectos",
      about: "Sobre Mí",
      certifications: "Certificaciones",
      skills: "Habilidades",
    },
    home: {
      greeting: "Hola, soy",
      name: "Carola Cardozo",
      role: "Desarrolladora de Software",
      description: "Apasionada por crear soluciones tecnológicas innovadoras y experiencias digitales excepcionales.",
      cta: "Ver Proyectos",
    },
    projects: {
      title: "Proyectos Destacados",
      subtitle: "Algunos de mis trabajos más recientes",
      viewProject: "Ver Proyecto",
      projects: [
        {
          title: "E-commerce Platform",
          description: "Plataforma de comercio electrónico completa con gestión de inventario y pagos.",
          technologies: ["React", "Node.js", "MongoDB", "Stripe"],
          link: "#",
        },
        {
          title: "Task Management App",
          description: "Aplicación de gestión de tareas con colaboración en tiempo real.",
          technologies: ["Next.js", "TypeScript", "Prisma", "Socket.io"],
          link: "#",
        },
        {
          title: "Data Analytics Dashboard",
          description: "Dashboard interactivo para visualización y análisis de datos empresariales.",
          technologies: ["React", "D3.js", "Python", "FastAPI"],
          link: "#",
        },
      ],
    },
    about: {
      title: "Sobre Mí",
      description:
        "Soy un desarrollador de software con más de 3 años de experiencia creando aplicaciones web y móviles. Me especializo en tecnologías modernas como React, Node.js y Python. Siempre busco aprender nuevas tecnologías y enfrentar desafíos que me permitan crecer profesionalmente.",
    },
    certifications: {
      title: "Certificaciones",
      subtitle: "Mis logros y certificaciones profesionales",
      certs: [
        {
          title: "AWS Certified Developer",
          description: "Certificación en desarrollo de aplicaciones en la nube con Amazon Web Services.",
        },
        {
          title: "React Professional Certificate",
          description: "Certificación avanzada en desarrollo con React y ecosistema moderno de JavaScript.",
        },
        {
          title: "Google Cloud Professional",
          description: "Certificación en arquitectura y desarrollo de soluciones en Google Cloud Platform.",
        },
      ],
    },
    skills: {
      title: "Habilidades Técnicas",
      subtitle: "Tecnologías y herramientas que domino",
      skillsList: [
        "JavaScript/TypeScript",
        "React/Next.js",
        "Node.js/Express",
        "Python/Django",
        "MongoDB/PostgreSQL",
        "AWS/Google Cloud",
        "Docker/Kubernetes",
        "Git/GitHub",
      ],
    },
    footer: {
      contact: "Contacto",
      email: "tu.email@ejemplo.com",
      phone: "+1 (555) 123-4567",
      copyright: "© 2024 Tu Nombre. Todos los derechos reservados.",
    },
  },
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      about: "About Me",
      certifications: "Certifications",
      skills: "Skills",
    },
    home: {
      greeting: "Hi, I'm",
      name: "Your Name",
      role: "Software Developer",
      description: "Passionate about creating innovative technological solutions and exceptional digital experiences.",
      cta: "View Projects",
    },
    projects: {
      title: "Featured Projects",
      subtitle: "Some of my most recent work",
      viewProject: "View Project",
      projects: [
        {
          title: "E-commerce Platform",
          description: "Complete e-commerce platform with inventory management and payments.",
          technologies: ["React", "Node.js", "MongoDB", "Stripe"],
          link: "#",
        },
        {
          title: "Task Management App",
          description: "Task management application with real-time collaboration.",
          technologies: ["Next.js", "TypeScript", "Prisma", "Socket.io"],
          link: "#",
        },
        {
          title: "Data Analytics Dashboard",
          description: "Interactive dashboard for business data visualization and analysis.",
          technologies: ["React", "D3.js", "Python", "FastAPI"],
          link: "#",
        },
      ],
    },
    about: {
      title: "About Me",
      description:
        "I'm a software developer with over 3 years of experience creating web and mobile applications. I specialize in modern technologies like React, Node.js, and Python. I'm always looking to learn new technologies and face challenges that allow me to grow professionally.",
    },
    certifications: {
      title: "Certifications",
      subtitle: "My professional achievements and certifications",
      certs: [
        {
          title: "AWS Certified Developer",
          description: "Certification in cloud application development with Amazon Web Services.",
        },
        {
          title: "React Professional Certificate",
          description: "Advanced certification in React development and modern JavaScript ecosystem.",
        },
        {
          title: "Google Cloud Professional",
          description: "Certification in architecture and solution development on Google Cloud Platform.",
        },
      ],
    },
    skills: {
      title: "Technical Skills",
      subtitle: "Technologies and tools I master",
      skillsList: [
        "JavaScript/TypeScript",
        "React/Next.js",
        "Node.js/Express",
        "Python/Django",
        "MongoDB/PostgreSQL",
        "AWS/Google Cloud",
        "Docker/Kubernetes",
        "Git/GitHub",
      ],
    },
    footer: {
      contact: "Contact",
      email: "your.email@example.com",
      phone: "+1 (555) 123-4567",
      copyright: "© 2024 Your Name. All rights reserved.",
    },
  },
}

export default function Portfolio() {
  const [language, setLanguage] = useState<"es" | "en">("es")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  const t = texts[language]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold text-primary"
            >
              {t.home.name}
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {Object.entries(t.nav).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {value}
                </button>
              ))}
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLanguage(language === "es" ? "en" : "es")}
                  className="text-muted-foreground hover:text-primary"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {language.toUpperCase()}
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href="https://linkedin.com/in/carola-cardozo" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href="https://github.com/carolacodes" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 border-t border-border"
            >
              <div className="flex flex-col space-y-4">
                {Object.entries(t.nav).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => scrollToSection(key)}
                    className="text-left text-muted-foreground hover:text-primary transition-colors"
                  >
                    {value}
                  </button>
                ))}
                <div className="flex items-center space-x-4 pt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setLanguage(language === "es" ? "en" : "es")}
                    className="text-muted-foreground hover:text-primary"
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    {language.toUpperCase()}
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <a href="https://linkedin.com/in/carola-cardozo" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <a href="https://github.com/carolacodes" target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ opacity }}
          >
            <div className="mb-8 relative w-48 h-48 mx-auto">
              <Image
                src="/images/perfil.jpg"
                alt="Profile"
                fill
                className="rounded-full shadow-2xl border-4 border-primary/20 object-cover"
              />
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold mb-4 text-balance">
              {t.home.greeting} <span className="text-primary">{t.home.name}</span>
            </h1>
            <h2 className="text-xl sm:text-2xl text-muted-foreground mb-6">{t.home.role}</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">{t.home.description}</p>
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {t.home.cta}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{t.projects.title}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{t.projects.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.projects.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 bg-card border-border">
                  <CardHeader>
                    <Image
                      src="/images/perfil.jpg"
                      alt={project.title}
                      width={400}   // poné un ancho fijo (ejemplo)
                      height={200}  // poné una altura fija
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <CardDescription className="text-pretty">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full bg-transparent" asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        {t.projects.viewProject}
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-balance">{t.about.title}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{t.about.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{t.certifications.title}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{t.certifications.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.certifications.certs.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">{cert.title}</CardTitle>
                    <CardDescription className="text-pretty">{cert.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{t.skills.title}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{t.skills.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {t.skills.skillsList.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300 bg-card border-border">
                  <CardContent className="p-0">
                    <h3 className="font-semibold text-sm">{skill}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">{t.footer.contact}</h3>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 mb-8">
              <a
                href={`mailto:${t.footer.email}`}
                className="flex items-center text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 mr-2" />
                {t.footer.email}
              </a>
              <span className="text-muted-foreground">{t.footer.phone}</span>
            </div>
            <div className="flex justify-center space-x-6 mb-8">
              <Button variant="ghost" size="sm" asChild>
                <a href="https://linkedin.com/in/carola-cardozo" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="https://github.com/carolacodes" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
