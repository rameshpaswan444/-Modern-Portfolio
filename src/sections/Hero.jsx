import { Button } from "../components/Button";
import { ArrowRight, ChevronDown, Download, Github, Linkedin } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  "React",
  "JavaScript",
  " Core Java",
  "SpringBoot",
  "Spring MVC",
  "Hibernate",
  "JPA",
  "Microservices",
  "Angular",
  "JWT",
  "Spring Security",
  "MYSQL",
  "Git",
  "GitHub",
];

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/landing.avif"
          alt="landing page"
          className="w-full h-full object-cover opacity-100"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background"></div>
      </div>
      {/* Green dots */}
      <div>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-40"
            style={{
              backgroundColor: "blue",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
      {/* content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* left column -text content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary animation-delay-100 ">
                <span className="text-white  w-2 h-2 bg-primary rounded-full" />
                Software Engineer . Java Developer
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md-text-6xl lg:text-7xl font-bold leading-tight animate-fade-in ">
               Turning ideas into <span className="text-primary glow-text"> Applications </span>
                <br />
             
                <span className="font-serif itallic font-normal text-white">
                 and modern Technologies.
                </span>
              </h1>
              <p className="text=lg text-muted-foreground max-w-lg animate-fade-in animation-delay-800">
                Hi, i'm Ramesh Paswan - a Computer Engineer specializing in Java
                and React.
              </p>
            </div>
            {/* Call to Action */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="lg"onClick={() => window.location.href = "#contact"}>
                Contact Me <ArrowRight className="w-5 h-5"  />
              </Button>

              <button onClick={()=>window.open("/resume/Ramesh-resume400.pdf", "_blank")}  className="relative bg-transparent border border-border text-foreground hover:border-primary/50 transition-all duration-1000 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed group px-8 py-4 text-lg font-medium rounded-full overflow-visible animated-border">
                {/* animated button */}
                <svg
                  className="absolute left-0 top-0 w-full h-full pointer-events-none"
                  viewBox="0 0 200 60"
                  preserveAspectRatio="none"
                  style={{ overflow: "visible" }}
                >
                  <path
                    d="M 30,1 A 29,29 0 0 1,30  L 1,30 A 29,29 0 0 1,30,59 L 170,59 A 29,29 0 0 1,199,30 L 199,30 A 29,29 0 0 1,170,1 Z"
                    fill="none"
                    stroke="cyan"
                    strokeWidth="2"
                    strokeDasharray="400 550"
                    strokeDashoffset="400"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animated-border-path"
                  />
                </svg>
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Download />
                  <AnimatedBorderButton className="w-5 h-5" />
                
                  Download CV
                </span>
              </button>
            </div>
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow :</span>
              {[
                { icon: Github, href: "https://github.com/rameshpaswan444" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/er-ramesh-paswan-a8b121197/" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/30 transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          {/* Right column - profile image */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl glow-border">
                <img
                  src="/Ramesh-img.png"
                  alt="Ramesh Paswan"
                  className="w-full aspect-4/5 object-cover rounded-2xl"
                />
                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                {/* stats badge */}
                <div className="absolute -top-4 -left-4 glass-rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-green-500">2+</div>
                  <div className="text-xs text-muted-green">
                    Years Exp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* skills section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I worked with
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marque">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary">
        <span className="text-xs uppercase tracking-wider">Scroll</span>
        <ChevronDown className="w-6 h-6 animate-bounce"/>
        </a>
      </div>
      
    </section>
  );
};
