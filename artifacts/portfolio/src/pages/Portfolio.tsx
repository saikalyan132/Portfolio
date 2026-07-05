import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Download, CheckCircle2, ArrowUpRight, Code2, Database, LayoutTemplate, Terminal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Form Schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters.")
});

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Portfolio() {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // Roles for Typing Animation
  const roles = ["Full Stack Developer", "AI/ML Enthusiast", "Computer Science Student", "Problem Solver"];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [roles.length]);

  // Handle active navigation highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "experience", "education", "achievements", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const contactForm = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" }
  });

  function onContactSubmit(data: z.infer<typeof contactSchema>) {
    toast({
      title: "Message sent!",
      description: "I will get back to you soon.",
    });
    contactForm.reset();
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-border transition-all">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            data-testid="button-nav-home"
            onClick={() => scrollTo("home")}
            className="font-bold text-xl tracking-tight text-foreground"
          >
            Madhav Kalyan
          </button>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {["About", "Skills", "Projects", "Experience", "Education", "Achievements", "Contact"].map((item) => (
              <button
                key={item}
                data-testid={`button-nav-${item.toLowerCase()}`}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`transition-colors hover:text-primary ${
                  activeSection === item.toLowerCase() ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a data-testid="link-github-nav" href="https://github.com/saikalyan132" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a data-testid="link-linkedin-nav" href="https://www.linkedin.com/in/madhav-kalyan-730178291/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2" />
          </div>

          <motion.div 
            style={{ opacity: heroOpacity }}
            className="max-w-6xl mx-auto px-6 z-10 w-full grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 px-3 py-1 text-sm rounded-full">
                  Available for opportunities
                </Badge>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                  Hi, I am <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    Madhav Kalyan
                  </span>
                </h1>
                <div className="h-10">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={roleIndex}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-xl md:text-2xl font-medium text-muted-foreground"
                    >
                      {roles[roleIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                  Building thoughtful software. Learning every day.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button data-testid="button-view-work" size="lg" onClick={() => scrollTo("projects")} className="h-12 px-8 text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                  View My Work
                </Button>
                <Button data-testid="button-download-resume" asChild size="lg" variant="outline" className="h-12 px-8 text-base border-border hover:bg-accent/5">
                  <a href="#">
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-[2rem] rotate-6 opacity-20 blur-xl" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-[2rem] p-1">
                  <div className="w-full h-full bg-card rounded-[1.9rem] flex items-center justify-center">
                    <span className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary">
                      MK
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 bg-white relative">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="space-y-12"
            >
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">About Me</h2>
                <div className="w-20 h-1 bg-primary rounded-full" />
              </div>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                I am a Computer Science student at SRM University AP, specializing in AI and ML. I got into programming because I genuinely enjoy figuring out how things work — whether that is building a full-stack web app or training a machine learning model. Over the past year I have worked on a clinic appointment system, a sentiment analysis pipeline, and completed a MERN stack internship. I learn fast and I take my work seriously.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border">
                {[
                  { label: "Projects Completed", value: "2+" },
                  { label: "Internship", value: "1" },
                  { label: "Tech Stacks", value: "3" },
                  { label: "CGPA", value: "7.83" }
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <h4 className="text-4xl font-extrabold text-foreground">{stat.value}</h4>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="space-y-16"
            >
              <div className="space-y-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Technical Skills</h2>
                <p className="text-muted-foreground">The tools and technologies I use to bring ideas to life.</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                  {
                    category: "Programming",
                    icon: <Terminal className="w-5 h-5 text-primary" />,
                    skills: [
                      { name: "Python", val: 72 }, { name: "C++", val: 68 }, { name: "Java", val: 58 },
                      { name: "JavaScript", val: 50 }, { name: "TypeScript", val: 45 }
                    ]
                  },
                  {
                    category: "Frontend",
                    icon: <LayoutTemplate className="w-5 h-5 text-primary" />,
                    skills: [
                      { name: "HTML", val: 78 }, { name: "CSS", val: 75 },
                      { name: "React.js", val: 65 }, { name: "Tailwind CSS", val: 70 }
                    ]
                  },
                  {
                    category: "Backend",
                    icon: <Database className="w-5 h-5 text-primary" />,
                    skills: [
                      { name: "Node.js", val: 58 }, { name: "Express.js", val: 55 },
                      { name: "REST APIs", val: 60 }, { name: "JWT Auth", val: 50 }
                    ]
                  },
                  {
                    category: "Databases",
                    icon: <Database className="w-5 h-5 text-primary" />,
                    skills: [
                      { name: "MongoDB", val: 65 }, { name: "MySQL", val: 60 }
                    ]
                  },
                  {
                    category: "AI/ML",
                    icon: <Code2 className="w-5 h-5 text-primary" />,
                    skills: [
                      { name: "Machine Learning", val: 72 }, { name: "NLP", val: 70 },
                      { name: "Scikit-learn", val: 68 }, { name: "Pandas", val: 72 }, { name: "NumPy", val: 70 }
                    ]
                  },
                  {
                    category: "Tools",
                    icon: <Terminal className="w-5 h-5 text-primary" />,
                    skills: [
                      { name: "Git", val: 72 }, { name: "GitHub", val: 75 },
                      { name: "VS Code", val: 90 }, { name: "Postman", val: 68 }, { name: "Linux", val: 55 }
                    ]
                  }
                ].map((group, idx) => (
                  <Card key={idx} className="border-border shadow-sm">
                    <CardContent className="p-6 space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">{group.icon}</div>
                        <h3 className="font-semibold text-lg">{group.category}</h3>
                      </div>
                      <div className="space-y-4">
                        {group.skills.map((skill, sIdx) => (
                          <div key={sIdx} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="font-medium text-foreground">{skill.name}</span>
                              <span className="text-muted-foreground">{skill.val}%</span>
                            </div>
                            <Progress value={skill.val} className="h-1.5" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="space-y-16"
            >
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured Projects</h2>
                <p className="text-muted-foreground text-lg">Real-world problems, solved with code.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                {/* Project 1 */}
                <Card className="overflow-hidden border-border flex flex-col h-full hover:shadow-xl transition-all duration-300 group">
                  <div className="h-48 relative bg-gradient-to-br from-indigo-500 to-cyan-400 p-6 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="1"/></pattern></defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                      </svg>
                    </div>
                    <Database className="w-20 h-20 text-white opacity-80" />
                  </div>
                  <CardContent className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">Clinic Appointment System</h3>
                        <p className="text-muted-foreground font-medium">Full-stack role-based appointment booking system</p>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-0">Completed</Badge>
                    </div>
                    
                    <Tabs defaultValue="overview" className="mt-4 flex-grow">
                      <TabsList className="grid w-full grid-cols-3 mb-4">
                        <TabsTrigger data-testid="tab-project1-overview" value="overview">Overview</TabsTrigger>
                        <TabsTrigger data-testid="tab-project1-solution" value="solution">Solution</TabsTrigger>
                        <TabsTrigger data-testid="tab-project1-tech" value="tech">Tech</TabsTrigger>
                      </TabsList>
                      <TabsContent value="overview" className="text-muted-foreground text-sm leading-relaxed">
                        Complete web application for managing clinic appointments with three distinct role-based dashboards for patients, doctors, and administrators.
                      </TabsContent>
                      <TabsContent value="solution" className="text-muted-foreground text-sm leading-relaxed">
                        <span className="block mb-2"><strong className="text-foreground">Problem:</strong> Clinic appointment management is often done manually. Patients waste time, doctors have no clear schedule view.</span>
                        <span className="block"><strong className="text-foreground">Solution:</strong> Full-stack app with JWT-protected role-based access — patients book appointments, doctors view schedules, admins manage everything.</span>
                      </TabsContent>
                      <TabsContent value="tech" className="text-muted-foreground text-sm">
                        <div className="flex flex-wrap gap-2">
                          {["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"].map(t => (
                            <Badge key={t} variant="secondary">{t}</Badge>
                          ))}
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="pt-8 mt-auto">
                      <Button asChild variant="outline" className="w-full">
                        <a data-testid="link-github-project-1" href="https://github.com/saikalyan132" target="_blank" rel="noreferrer">
                          <Github className="w-4 h-4 mr-2" /> View Repository
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Project 2 */}
                <Card className="overflow-hidden border-border flex flex-col h-full hover:shadow-xl transition-all duration-300 group">
                  <div className="h-48 relative bg-gradient-to-br from-violet-500 to-indigo-500 p-6 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs><pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle fill="white" cx="2" cy="2" r="2"></circle></pattern></defs>
                        <rect x="0" y="0" width="100%" height="100%" fill="url(#dots)"></rect>
                      </svg>
                    </div>
                    <Code2 className="w-20 h-20 text-white opacity-80" />
                  </div>
                  <CardContent className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">Review Sentiment Analysis</h3>
                        <p className="text-muted-foreground font-medium">ML pipeline for classifying patient reviews</p>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-0">Completed</Badge>
                    </div>
                    
                    <Tabs defaultValue="overview" className="mt-4 flex-grow">
                      <TabsList className="grid w-full grid-cols-3 mb-4">
                        <TabsTrigger data-testid="tab-project2-overview" value="overview">Overview</TabsTrigger>
                        <TabsTrigger data-testid="tab-project2-solution" value="solution">Solution</TabsTrigger>
                        <TabsTrigger data-testid="tab-project2-tech" value="tech">Tech</TabsTrigger>
                      </TabsList>
                      <TabsContent value="overview" className="text-muted-foreground text-sm leading-relaxed">
                        Machine learning system that classifies patient reviews into Positive, Negative, or Neutral.
                      </TabsContent>
                      <TabsContent value="solution" className="text-muted-foreground text-sm leading-relaxed">
                        <span className="block mb-2"><strong className="text-foreground">Problem:</strong> Manually reading hundreds of patient reviews to gauge satisfaction is time-consuming and inconsistent.</span>
                        <span className="block"><strong className="text-foreground">Solution:</strong> Classification pipeline using TF-IDF vectorization with Logistic Regression and Naive Bayes models.</span>
                      </TabsContent>
                      <TabsContent value="tech" className="text-muted-foreground text-sm">
                        <div className="flex flex-wrap gap-2">
                          {["Python", "Scikit-learn", "Pandas", "NLTK"].map(t => (
                            <Badge key={t} variant="secondary">{t}</Badge>
                          ))}
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="pt-8 mt-auto">
                      <Button asChild variant="outline" className="w-full">
                        <a data-testid="link-github-project-2" href="https://github.com/saikalyan132" target="_blank" rel="noreferrer">
                          <Github className="w-4 h-4 mr-2" /> View Repository
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="py-24 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Experience */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tight">Work Experience</h2>
                  <div className="w-12 h-1 bg-primary rounded-full" />
                </div>
                
                <Card className="relative overflow-hidden border-l-4 border-l-primary shadow-sm">
                  <CardContent className="p-8">
                    <div className="mb-4">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-foreground">MERN Full Stack Intern</h3>
                        <Badge variant="secondary" className="w-fit">Jun 2025 – Jul 2025</Badge>
                      </div>
                      <p className="text-primary font-medium">Edubot Software and Services</p>
                    </div>
                    <ul className="space-y-3 text-muted-foreground text-sm">
                      <li className="flex items-start"><CheckCircle2 className="w-4 h-4 text-primary mr-3 mt-0.5 shrink-0" /> Developed full-stack Clinic Appointment Web Application with role-based access</li>
                      <li className="flex items-start"><CheckCircle2 className="w-4 h-4 text-primary mr-3 mt-0.5 shrink-0" /> Built responsive UIs with React, Vite, and Tailwind CSS</li>
                      <li className="flex items-start"><CheckCircle2 className="w-4 h-4 text-primary mr-3 mt-0.5 shrink-0" /> Implemented backend APIs with Express.js and integrated MongoDB Atlas</li>
                      <li className="flex items-start"><CheckCircle2 className="w-4 h-4 text-primary mr-3 mt-0.5 shrink-0" /> Integrated JWT authentication and protected routing</li>
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"].map(t => (
                        <Badge key={t} variant="outline" className="bg-background">{t}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Education */}
              <motion.div id="education" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tight">Education</h2>
                  <div className="w-12 h-1 bg-primary rounded-full" />
                </div>
                
                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                  {[
                    { degree: "B.Tech – Computer Science Engineering (AI & ML)", school: "SRM University, AP", date: "2023–Present", marks: "CGPA: 7.83", current: true },
                    { degree: "Intermediate (MPC)", school: "Sri Chaitanya Junior College", date: "2021–2023", marks: "90.2%" },
                    { degree: "Class X", school: "Vivekananda Nextgen English School", date: "2020–2021", marks: "86.6%" }
                  ].map((edu, idx) => (
                    <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary/20 text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        <div className={`w-3 h-3 rounded-full ${edu.current ? "bg-primary" : "bg-muted"}`} />
                      </div>
                      <Card className={`w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] ${edu.current ? "border-primary/50 shadow-md" : "border-border shadow-sm"}`}>
                        <CardContent className="p-5">
                          <h4 className="font-bold text-foreground mb-1 leading-snug">{edu.degree}</h4>
                          <p className="text-sm font-medium text-primary mb-2">{edu.school}</p>
                          <div className="flex justify-between items-center text-xs text-muted-foreground">
                            <span>{edu.date}</span>
                            <Badge variant="secondary">{edu.marks}</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS & CERTIFICATIONS */}
        <section id="achievements" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Achievements</h2>
                <div className="w-12 h-1 bg-primary rounded-full" />
              </div>
              <div className="space-y-4">
                {[
                  "Oracle Certified Professional Java SE 17",
                  "Best PPT and Presentation Award — Fortex Hackathon",
                  "Adobe India Hackathon Participant",
                  "CODE4HER Participant",
                  "MERN Full Stack Internship at Edubot"
                ].map((ach, idx) => (
                  <div key={idx} className="flex items-center p-4 rounded-xl border border-border bg-background/50 hover:bg-background transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-4 shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <p className="font-medium text-foreground">{ach}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">Certifications</h2>
                <div className="w-12 h-1 bg-primary rounded-full" />
              </div>
              <div className="space-y-4">
                <Card className="border-border hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2">Oracle Certified Professional: Java SE 17 Developer</h3>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>Oracle</span>
                      <span>2024</span>
                    </div>
                  </CardContent>
                </Card>

                <Dialog>
                  <DialogTrigger asChild>
                    <Card data-testid="button-cert-more" className="border-dashed border-2 bg-transparent hover:bg-muted/50 transition-colors cursor-pointer">
                      <CardContent className="p-6 flex flex-col items-center justify-center text-muted-foreground h-[116px]">
                        <ArrowUpRight className="w-6 h-6 mb-2" />
                        <span className="font-medium">More Coming Soon</span>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent data-testid="dialog-cert-more">
                    <DialogHeader>
                      <DialogTitle>Continuous Learning</DialogTitle>
                    </DialogHeader>
                    <div className="py-6 text-center text-muted-foreground">
                      I am constantly exploring new technologies and adding to my skill set. Check back soon for more certifications!
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </motion.div>
          </div>
        </section>

        {/* GITHUB */}
        <section id="github" className="py-24 bg-background">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="space-y-8">
              <div className="space-y-4 flex flex-col items-center">
                <Github className="w-12 h-12 text-foreground" />
                <h2 className="text-3xl font-bold tracking-tight">Open Source Work</h2>
                <p className="text-muted-foreground">Check out my repositories on GitHub</p>
              </div>

              <Card className="overflow-hidden border-border bg-white p-2 max-w-lg mx-auto hover:shadow-lg transition-shadow">
                <a data-testid="link-github-stats" href="https://github.com/saikalyan132" target="_blank" rel="noreferrer" className="block">
                  <img 
                    src="https://github-readme-stats.vercel.app/api?username=saikalyan132&show_icons=true&theme=default&hide_border=true" 
                    alt="GitHub Stats for saikalyan132" 
                    className="w-full h-auto"
                  />
                </a>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="grid lg:grid-cols-2 gap-16">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Get In Touch</h2>
                  <p className="text-lg text-muted-foreground">
                    Have a question or want to work together? Leave a message and I'll get back to you as soon as possible.
                  </p>
                </div>

                <div className="space-y-6">
                  <a data-testid="link-contact-email" href="mailto:kalyanmadhav22@gmail.com" className="flex items-center p-4 rounded-xl border border-border hover:bg-background transition-colors group">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm text-muted-foreground font-medium">Email</p>
                      <p className="font-semibold text-foreground">kalyanmadhav22@gmail.com</p>
                    </div>
                  </a>

                  <div data-testid="link-contact-phone" className="flex items-center p-4 rounded-xl border border-border hover:bg-background transition-colors group">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm text-muted-foreground font-medium">Phone</p>
                      <p className="font-semibold text-foreground">+91 9398787394</p>
                    </div>
                  </div>

                  <a data-testid="link-contact-linkedin" href="https://www.linkedin.com/in/madhav-kalyan-730178291/" target="_blank" rel="noreferrer" className="flex items-center p-4 rounded-xl border border-border hover:bg-background transition-colors group">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm text-muted-foreground font-medium">LinkedIn</p>
                      <p className="font-semibold text-foreground">Madhav Kalyan</p>
                    </div>
                  </a>
                </div>
              </div>

              <Card className="border-border shadow-lg">
                <CardContent className="p-8">
                  <Form {...contactForm}>
                    <form data-testid="form-contact" onSubmit={contactForm.handleSubmit(onContactSubmit)} className="space-y-6">
                      <FormField
                        control={contactForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input data-testid="input-contact-name" placeholder="John Doe" {...field} className="bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={contactForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input data-testid="input-contact-email" placeholder="john@example.com" {...field} className="bg-background" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={contactForm.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea data-testid="input-contact-message" placeholder="How can I help you?" className="min-h-[120px] bg-background" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button data-testid="button-submit-contact" type="submit" className="w-full h-12 text-base">Send Message</Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 bg-foreground text-background">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="font-bold text-lg tracking-tight">Madhav Kalyan</p>
              <p className="text-background/60 text-sm mt-1">Built with React and TypeScript</p>
            </div>
            <div className="flex items-center gap-4">
              <a data-testid="link-footer-github" href="https://github.com/saikalyan132" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a data-testid="link-footer-linkedin" href="https://www.linkedin.com/in/madhav-kalyan-730178291/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="text-sm text-background/60">
              &copy; 2025 Madhav Kalyan. All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
