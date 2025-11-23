import { useState, useEffect, useRef } from "react";
import "@/App.css";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Moon, Sun, Menu, X, MapPin, Phone, Mail, Rocket, Code, Smartphone, ShoppingCart, Layers, Cpu, Wrench, HeadphonesIcon, ArrowRight, CheckCircle, Zap, Target, Eye, Send, ExternalLink, ChevronRight, Users, Award, TrendingUp, Globe } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [theme, setTheme] = useState("light");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [currentTagline, setCurrentTagline] = useState(0);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [projectForm, setProjectForm] = useState({ name: "", email: "", phone: "", project_type: "", description: "", budget_range: "", timeline: "" });
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const sectionRefs = useRef({});

  const taglines = [
    "Innovating Ideas. Guiding Futures.",
    "Your Guide to Intelligent Innovation.",
    "Innovation Engineered. Excellence Delivered.",
    "Build. Innovate. Deliver."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Update active section
      const sections = ["home", "about", "services", "projects", "contact"];
      for (const section of sections) {
        const element = sectionRefs.current[section];
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({ ...prev, [entry.target.id]: entry.isIntersecting }));
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const scrollToSection = (sectionId) => {
    sectionRefs.current[sectionId]?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/contact`, contactForm);
      toast.success("Message sent successfully! We'll get back to you soon.");
      setContactForm({ name: "", email: "", phone: "", service: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    }
  };

  const handleProjectInquiry = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/project-inquiry`, projectForm);
      toast.success("Project inquiry submitted! Our team will contact you shortly.");
      setProjectForm({ name: "", email: "", phone: "", project_type: "", description: "", budget_range: "", timeline: "" });
    } catch (error) {
      toast.error("Failed to submit inquiry. Please try again.");
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/newsletter`, { email: newsletterEmail });
      toast.success("Successfully subscribed to newsletter!");
      setNewsletterEmail("");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to subscribe. Please try again.");
    }
  };

  const services = [
    { icon: Award, title: "Final Year Projects", desc: "Premium academic projects with full documentation, viva support, and industry-level implementation." },
    { icon: Cpu, title: "IoT Development", desc: "Smart systems with sensors, cloud integration, real-time monitoring, and edge computing solutions." },
    { icon: Zap, title: "Hackathanos", desc: "Rapid prototyping for hackathons with MVP development, pitch-ready demos, and unique storytelling." },
    { icon: Globe, title: "Web Development", desc: "Modern web apps with React, Next.js, real-time dashboards, and stunning UI animations." },
    { icon: Smartphone, title: "Mobile Development", desc: "Cross-platform apps for Android & iOS with smooth UX, cloud sync, and offline capabilities." },
    { icon: Layers, title: "SaaS Development", desc: "Full-scale multi-tenant platforms with subscription models, analytics, and serverless deployment." },
    { icon: Code, title: "Full Stack Development", desc: "End-to-end systems with modern tech stack, secure authentication, and API integration." },
    { icon: ShoppingCart, title: "E-Commerce Systems", desc: "Complete online stores with payment gateways, inventory management, and order tracking." },
    { icon: Target, title: "Portfolio Development", desc: "Beautiful animated portfolios with 3D effects, glassmorphism, and personalized branding." },
    { icon: Wrench, title: "Hardware Supplies", desc: "ESP32, Arduino, sensors, robotics modules, and all verified IoT components." },
    { icon: HeadphonesIcon, title: "24/7 Support", desc: "Continuous support via WhatsApp, debugging assistance, and post-delivery maintenance." }
  ];

  const projects = [
    { title: "Weather Predictor AI", desc: "ML-powered climate prediction with regression models and real-time alerts.", tags: ["AI", "ML", "Python"] },
    { title: "Image Steganography", desc: "Military-grade encryption system for invisible data embedding in images.", tags: ["Security", "Encryption"] },
    { title: "One-Time Link Generator", desc: "Auto-expiring secure URLs for password sharing and temporary file access.", tags: ["Security", "Web"] },
    { title: "Caption Generator AI", desc: "AI app analyzing image context to generate stylish captions and hashtags.", tags: ["AI", "Computer Vision"] },
    { title: "TechStoner Platform", desc: "All-in-one tech portal with tools, utilities, mini apps, and AI assistants.", tags: ["Web", "Full Stack"] },
    { title: "Emotion Detector Camera", desc: "Real-time emotion detection using deep learning and video analysis.", tags: ["AI", "Computer Vision"] },
    { title: "CogniScope Research Assistant", desc: "AI-powered research paper analyzer with summaries and literature review.", tags: ["AI", "NLP"] },
    { title: "Alcohol Detection Attendance", desc: "IoT attendance system with MQ sensors and automated alert mechanisms.", tags: ["IoT", "Hardware"] },
    { title: "Soil Moisture Predictor", desc: "ML-based irrigation cycle prediction using sensors and historical data.", tags: ["IoT", "ML"] },
    { title: "Traffic T-Type Control", desc: "Smart traffic management with priority logic and auto signal timing.", tags: ["IoT", "Automation"] },
    { title: "Offline Ticket Verification", desc: "Fast QR/barcode scanning with ESP32 microcontroller offline processing.", tags: ["IoT", "Hardware"] },
    { title: "Environmental Analyzer", desc: "Multi-sensor system measuring air quality, temperature, humidity, and gas levels.", tags: ["IoT", "Sensors"] },
    { title: "Tank Management System", desc: "Automated motor control with level detection and overflow prevention.", tags: ["IoT", "Automation"] },
    { title: "Radar Detection System", desc: "Ultrasonic radar with rotational scanning and real-time distance mapping.", tags: ["IoT", "Hardware"] },
    { title: "Isai Café App", desc: "Digital ordering platform with menu management, tracking, and admin panel.", tags: ["Mobile", "Full Stack"] }
  ];

  return (
    <div className={`app ${theme}`} data-testid="app-container">
      {/* Navigation */}
      <nav className={`navbar ${scrollY > 50 ? 'scrolled' : ''}`} data-testid="navbar">
        <div className="nav-container">
          <div className="nav-logo" data-testid="nav-logo">
            <Rocket className="logo-icon" />
            <span className="logo-text">INOGUIDE</span>
          </div>
          
          <div className="nav-links desktop" data-testid="nav-links-desktop">
            {["home", "about", "services", "projects", "contact"].map((section) => (
              <button
                key={section}
                data-testid={`nav-link-${section}`}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
                onClick={() => scrollToSection(section)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="theme-toggle-button"
              className="theme-toggle"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-menu" data-testid="mobile-menu">
            {["home", "about", "services", "projects", "contact"].map((section) => (
              <button
                key={section}
                data-testid={`mobile-nav-link-${section}`}
                className="mobile-nav-link"
                onClick={() => scrollToSection(section)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        ref={(el) => (sectionRefs.current.home = el)}
        id="home"
        className={`hero-section ${isVisible.home ? 'visible' : ''}`}
        data-testid="hero-section"
      >
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge" data-testid="hero-badge">
            <Zap size={16} />
            <span>Building The Future</span>
          </div>
          
          <h1 className="hero-title" data-testid="hero-title">
            <span className="gradient-text">INOGUIDE</span>
          </h1>
          
          <div className="tagline-container" data-testid="tagline-container">
            <p className="hero-tagline rotating-text">
              {taglines[currentTagline]}
            </p>
          </div>
          
          <p className="hero-description" data-testid="hero-description">
            Technology-first company focused on building smart, scalable, real-world digital solutions for students, businesses, startups, and innovators.
          </p>
          
          <div className="hero-buttons" data-testid="hero-buttons">
            <Button
              size="lg"
              data-testid="get-started-button"
              onClick={() => scrollToSection("contact")}
              className="primary-button"
            >
              Get Started <ArrowRight className="ml-2" size={18} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-testid="explore-projects-button"
              onClick={() => scrollToSection("projects")}
              className="secondary-button"
            >
              Explore Projects
            </Button>
          </div>

          <div className="hero-stats" data-testid="hero-stats">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Projects Delivered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        ref={(el) => (sectionRefs.current.about = el)}
        id="about"
        className={`about-section ${isVisible.about ? 'visible' : ''}`}
        data-testid="about-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title" data-testid="about-title">About INOGUIDE</h2>
            <p className="section-subtitle" data-testid="about-subtitle">
              Transforming imagination into innovation with practical engineering & intelligent development
            </p>
          </div>

          <div className="about-grid">
            <Card className="about-card glass-card" data-testid="about-description-card">
              <CardHeader>
                <Target className="card-icon" />
                <CardTitle>Who We Are</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  INOGUIDE is a technology-first company focused on building smart, scalable, real-world digital solutions. 
                  We turn ideas into products using engineering excellence, creative UI/UX, and future-ready technology.
                </p>
                <p className="mt-4">
                  Our solutions are modern, reliable, cost-friendly, and performance-driven, serving students, businesses, startups, and innovators worldwide.
                </p>
              </CardContent>
            </Card>

            <Card className="about-card glass-card" data-testid="mission-card">
              <CardHeader>
                <Rocket className="card-icon" />
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  To transform imagination into innovation with practical engineering & intelligent development. 
                  We aim to deliver real-time problem-solving solutions that make a tangible impact.
                </p>
              </CardContent>
            </Card>

            <Card className="about-card glass-card" data-testid="vision-card">
              <CardHeader>
                <Eye className="card-icon" />
                <CardTitle>Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  To be a global partner for students, startups, and enterprises in achieving smart digital transformation. 
                  We envision a world where technology empowers every idea.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="why-choose-us" data-testid="why-choose-us">
            <h3 className="subsection-title">Why Choose INOGUIDE?</h3>
            <div className="features-grid">
              {[
                { icon: CheckCircle, text: "Premium Quality" },
                { icon: Zap, text: "Fast Development" },
                { icon: TrendingUp, text: "Affordable Pricing" },
                { icon: Code, text: "Modern Tech Stack" },
                { icon: Award, text: "Strong Documentation" },
                { icon: HeadphonesIcon, text: "Dedicated Support" },
                { icon: Rocket, text: "Innovation-First" },
                { icon: CheckCircle, text: "100% Satisfaction" }
              ].map((item, idx) => (
                <div key={idx} className="feature-item" data-testid={`feature-${idx}`}>
                  <item.icon className="feature-icon" size={24} />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        ref={(el) => (sectionRefs.current.services = el)}
        id="services"
        className={`services-section ${isVisible.services ? 'visible' : ''}`}
        data-testid="services-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title" data-testid="services-title">Our Services</h2>
            <p className="section-subtitle" data-testid="services-subtitle">
              Comprehensive technology solutions tailored to your needs
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, idx) => (
              <Card
                key={idx}
                className="service-card interactive-card"
                data-testid={`service-card-${idx}`}
              >
                <CardHeader>
                  <div className="service-icon-wrapper">
                    <service.icon className="service-icon" size={32} />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.desc}</CardDescription>
                  <Button
                    variant="ghost"
                    className="learn-more-btn"
                    data-testid={`service-learn-more-${idx}`}
                  >
                    Learn More <ChevronRight size={16} />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        ref={(el) => (sectionRefs.current.projects = el)}
        id="projects"
        className={`projects-section ${isVisible.projects ? 'visible' : ''}`}
        data-testid="projects-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title" data-testid="projects-title">Featured Projects</h2>
            <p className="section-subtitle" data-testid="projects-subtitle">
              Explore our portfolio of innovative solutions
            </p>
          </div>

          <Tabs defaultValue="all" className="projects-tabs" data-testid="projects-tabs">
            <TabsList className="tabs-list">
              <TabsTrigger value="all" data-testid="tab-all">All Projects</TabsTrigger>
              <TabsTrigger value="iot" data-testid="tab-iot">IoT</TabsTrigger>
              <TabsTrigger value="ai" data-testid="tab-ai">AI/ML</TabsTrigger>
              <TabsTrigger value="web" data-testid="tab-web">Web/Mobile</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="projects-grid">
              {projects.map((project, idx) => (
                <Card key={idx} className="project-card interactive-card" data-testid={`project-card-${idx}`}>
                  <CardHeader>
                    <CardTitle className="project-title">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="project-desc">{project.desc}</CardDescription>
                    <div className="project-tags">
                      {project.tags.map((tag, tagIdx) => (
                        <span key={tagIdx} className="project-tag" data-testid={`project-tag-${idx}-${tagIdx}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="iot" className="projects-grid">
              {projects.filter(p => p.tags.includes("IoT") || p.tags.includes("Hardware")).map((project, idx) => (
                <Card key={idx} className="project-card interactive-card">
                  <CardHeader>
                    <CardTitle className="project-title">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="project-desc">{project.desc}</CardDescription>
                    <div className="project-tags">
                      {project.tags.map((tag, tagIdx) => (
                        <span key={tagIdx} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="ai" className="projects-grid">
              {projects.filter(p => p.tags.includes("AI") || p.tags.includes("ML")).map((project, idx) => (
                <Card key={idx} className="project-card interactive-card">
                  <CardHeader>
                    <CardTitle className="project-title">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="project-desc">{project.desc}</CardDescription>
                    <div className="project-tags">
                      {project.tags.map((tag, tagIdx) => (
                        <span key={tagIdx} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="web" className="projects-grid">
              {projects.filter(p => p.tags.includes("Web") || p.tags.includes("Mobile") || p.tags.includes("Full Stack")).map((project, idx) => (
                <Card key={idx} className="project-card interactive-card">
                  <CardHeader>
                    <CardTitle className="project-title">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="project-desc">{project.desc}</CardDescription>
                    <div className="project-tags">
                      {project.tags.map((tag, tagIdx) => (
                        <span key={tagIdx} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>

          <div className="text-center mt-12">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="primary-button" data-testid="request-project-button">
                  Request Custom Project <ArrowRight className="ml-2" size={18} />
                </Button>
              </DialogTrigger>
              <DialogContent className="project-inquiry-dialog" data-testid="project-inquiry-dialog">
                <DialogHeader>
                  <DialogTitle>Project Inquiry</DialogTitle>
                  <DialogDescription>
                    Share your project details and we'll get back to you within 24 hours
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleProjectInquiry} className="inquiry-form">
                  <Input
                    placeholder="Your Name"
                    value={projectForm.name}
                    onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                    required
                    data-testid="inquiry-name-input"
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={projectForm.email}
                    onChange={(e) => setProjectForm({ ...projectForm, email: e.target.value })}
                    required
                    data-testid="inquiry-email-input"
                  />
                  <Input
                    type="tel"
                    placeholder="Phone Number"
                    value={projectForm.phone}
                    onChange={(e) => setProjectForm({ ...projectForm, phone: e.target.value })}
                    required
                    data-testid="inquiry-phone-input"
                  />
                  <Select
                    value={projectForm.project_type}
                    onValueChange={(value) => setProjectForm({ ...projectForm, project_type: value })}
                  >
                    <SelectTrigger data-testid="inquiry-project-type-select">
                      <SelectValue placeholder="Select Project Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="final-year">Final Year Project</SelectItem>
                      <SelectItem value="iot">IoT Development</SelectItem>
                      <SelectItem value="web">Web Development</SelectItem>
                      <SelectItem value="mobile">Mobile App</SelectItem>
                      <SelectItem value="saas">SaaS Platform</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <Textarea
                    placeholder="Project Description"
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    required
                    rows={4}
                    data-testid="inquiry-description-textarea"
                  />
                  <Input
                    placeholder="Budget Range (Optional)"
                    value={projectForm.budget_range}
                    onChange={(e) => setProjectForm({ ...projectForm, budget_range: e.target.value })}
                    data-testid="inquiry-budget-input"
                  />
                  <Input
                    placeholder="Timeline (Optional)"
                    value={projectForm.timeline}
                    onChange={(e) => setProjectForm({ ...projectForm, timeline: e.target.value })}
                    data-testid="inquiry-timeline-input"
                  />
                  <Button type="submit" className="w-full" data-testid="inquiry-submit-button">
                    Submit Inquiry <Send className="ml-2" size={16} />
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        ref={(el) => (sectionRefs.current.contact = el)}
        id="contact"
        className={`contact-section ${isVisible.contact ? 'visible' : ''}`}
        data-testid="contact-section"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title" data-testid="contact-title">Get In Touch</h2>
            <p className="section-subtitle" data-testid="contact-subtitle">
              Let's build something incredible together
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info" data-testid="contact-info">
              <Card className="info-card glass-card">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="contact-details">
                  <div className="contact-item" data-testid="contact-address">
                    <MapPin className="contact-icon" size={20} />
                    <div>
                      <p className="contact-label">Head Office</p>
                      <p className="contact-value">
                        1/1278, 3rd Street, South Bethel Nagar,<br />
                        Injambakkam, Chennai – Tamil Nadu, India
                      </p>
                    </div>
                  </div>
                  <div className="contact-item" data-testid="contact-phone">
                    <Phone className="contact-icon" size={20} />
                    <div>
                      <p className="contact-label">Phone</p>
                      <p className="contact-value">+91 7200809026</p>
                      <p className="contact-value">+91 8667273422</p>
                    </div>
                  </div>
                  <div className="contact-item" data-testid="contact-email">
                    <Mail className="contact-icon" size={20} />
                    <div>
                      <p className="contact-label">Email</p>
                      <p className="contact-value">info@inoguide.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="info-card glass-card mt-6">
                <CardHeader>
                  <CardTitle>Newsletter</CardTitle>
                  <CardDescription>Stay updated with our latest projects and innovations</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      required
                      data-testid="newsletter-email-input"
                    />
                    <Button type="submit" className="w-full mt-3" data-testid="newsletter-subscribe-button">
                      Subscribe <Send className="ml-2" size={16} />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <Card className="contact-form-card glass-card" data-testid="contact-form-card">
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription>Fill out the form and we'll respond within 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <Input
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    required
                    data-testid="contact-name-input"
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    required
                    data-testid="contact-email-input"
                  />
                  <Input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    data-testid="contact-phone-input"
                  />
                  <Select
                    value={contactForm.service}
                    onValueChange={(value) => setContactForm({ ...contactForm, service: value })}
                  >
                    <SelectTrigger data-testid="contact-service-select">
                      <SelectValue placeholder="Select Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="final-year">Final Year Projects</SelectItem>
                      <SelectItem value="iot">IoT Development</SelectItem>
                      <SelectItem value="web">Web Development</SelectItem>
                      <SelectItem value="mobile">Mobile Development</SelectItem>
                      <SelectItem value="saas">SaaS Development</SelectItem>
                      <SelectItem value="hardware">Hardware Supplies</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <Textarea
                    placeholder="Your Message"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    required
                    rows={5}
                    data-testid="contact-message-textarea"
                  />
                  <Button type="submit" className="w-full" size="lg" data-testid="contact-submit-button">
                    Send Message <Send className="ml-2" size={18} />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" data-testid="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <Rocket size={32} />
                <span>INOGUIDE</span>
              </div>
              <p className="footer-tagline">Your Guide to Intelligent Innovation</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <button onClick={() => scrollToSection("about")} className="footer-link">About</button>
              <button onClick={() => scrollToSection("services")} className="footer-link">Services</button>
              <button onClick={() => scrollToSection("projects")} className="footer-link">Projects</button>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <p className="footer-link">IoT Development</p>
              <p className="footer-link">Web Development</p>
              <p className="footer-link">Mobile Apps</p>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p className="footer-link">+91 7200809026</p>
              <p className="footer-link">Chennai, Tamil Nadu</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 INOGUIDE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;