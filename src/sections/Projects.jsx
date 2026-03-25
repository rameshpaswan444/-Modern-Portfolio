import { ArrowUpRight, Github } from "lucide-react";

const projects = [
    {
        title: "Movie Booking Application | Java, Spring Boot    ",
        description: "• Role-based access: Admin (manage movies, theaters, shows) & User (book tickets). • Role-based access: Admin (manage movies, theaters, shows) & User (book tickets). • CRUD operations for movies, theaters, and showtimes. • Implemented JWT based Authentication system for secure access. ",
        tags: ["SpringBoot"],
        image:"/projects/project2.jpg",
        link: "#",
        Github: "#"
    },
     {
        title: "Shopping Cart | Java, Spring Boot ",
        description: "• Implemented product catalog with categories, price, and stock quantity. • Performed CRUD operations using JDBC with MySQL to store product and order data. • Used Java Collections Framework (ArrayList, HashMap) to manage cart and product data. • Connected with MySQL Database, implemented JWT Authentication. ",
        tags: ["SpringBoot"],
        link: "#",
        Github: "#"
    }
    
]

export const Projects = () => {
    return( <section id="projects" className="py-32 relative overflow-hidden">
        {/* Blog sections */}
       <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"/>
       <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"/>
       <div className="constainer mx-auto px-6 relative z-10"></div>
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                Projects that
                <span className="font-serif italic font-normal"> make an impact.</span>
            </h2>
            <p className="text-muted-foreground animate-fade-in animation-delay-200">
               A selection of my  recent work, from complex enterprise and web applications to innovative tools that solve real-world problems. 
            </p>
        </div>
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
            {
                projects.map((projects, idx)=>(
                    <div>
                    <div key={idx} 
                    className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1" 
                    style={{animationDelay: `${(idx + 1)*100}ms`}}>
                    
                        {/* image */}
                        
                        <img src="{project.image}" alt={projects.title} className="w-full h-full object-cover transition-transform duration-700" />
                         {/* <div className="absolute inset-0 items-center justify-center gap-4 opacity-0 hover:opacity-100 transition-opacity duration-300"> */}
                         <div className="flex justify-between">
                        <a href={projects.link}>
                        <ArrowUpRight/>
                    </a>
                    <a>
                        <Github/>
                    </a>

                    </div>
                    </div>
                    {/* Overlay link */}
                    
                 
                   

                    </div>
                ))
            }

        </div>
      </div>
      </section>
    )
};