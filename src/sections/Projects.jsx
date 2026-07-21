// import { ArrowUpRight, Github } from "lucide-react";

// const projects = [
//     {
//         title: "Student ERP System",
//         description: "• Role-based access: Admin (manage students, courses, grades) & User (view information). • CRUD operations for students, courses, and grades. • Implemented JWT based Authentication system for secure access. ",
//         tags: ["SpringBoot"],
//         image:"/projects/project2.jpg",
//         link: "#",
//         Github: "#"
//     },
//      {
//         title: "Shopping Cart | Java, Spring Boot ",
//         description: "• Implemented product catalog with categories, price, and stock quantity. • Performed CRUD operations using JDBC with MySQL to store product and order data. • Used Java Collections Framework (ArrayList, HashMap) to manage cart and product data. • Connected with MySQL Database, implemented JWT Authentication. ",
//         tags: ["SpringBoot"],
//         link: "#",
//         Github: "#"
//     }
    
// ]

// export const Projects = () => {
//     return( <section id="projects" className="py-32 relative overflow-hidden">
//         {/* Blog sections */}
//        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"/>
//        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"/>
//        <div className="constainer mx-auto px-6 relative z-10"></div>
//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mx-auto max-w-3xl mb-16">
//             <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
//             <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
//                 Projects that
//                 <span className="font-serif italic font-normal"> make an impact.</span>
//             </h2>
//             <p className="text-muted-foreground animate-fade-in animation-delay-200">
//                A selection of my  recent work, from complex enterprise and web applications to innovative tools that solve real-world problems. 
//             </p>
//         </div>
//         {/* Projects Grid */}
//         <div className="grid md:grid-cols-2 gap-8">
//             {
//                 projects.map((projects, idx)=>(
//                     <div>
//                     <div key={idx} 
//                     className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1" 
//                     style={{animationDelay: `${(idx + 1)*100}ms`}}>
                    
//                         {/* image */}
                        
//                         <img src="{project.image}" alt={projects.title} className="w-full h-full object-cover transition-transform duration-700" />
//                          {/* <div className="absolute inset-0 items-center justify-center gap-4 opacity-0 hover:opacity-100 transition-opacity duration-300"> */}
//                          <div className="flex justify-between">
//                         <a href={projects.link}>
//                         <ArrowUpRight/>
//                     </a>
//                     <a>
//                         <Github/>
//                     </a>

//                     </div>
//                     </div>
//                     {/* Overlay link */}
                    
                 
                   

//                     </div>
//                 ))
//             }

//         </div>
//       </div>
//       </section>
//     )
// };

import { ArrowUpRight, Github } from "lucide-react";

export const projects = [
  {
    title: "Student ERP System",
    description:
      "A secure ERP backend built with Spring Boot featuring JWT authentication, role-based access control, student/teacher management, attendance, marks, GPA calculation, PDF transcript generation, and email notifications.",

    image: "/images/Student-erp.png",

    tags: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "JWT",
      "MySQL",
    ],

    live: "https://github.com/rameshpaswan444/Student-ERP-System",

    github: "https://github.com/rameshpaswan444/Student-ERP-System",
  },

  {
    title: "Secure Digital Banking System",

    description:
      "A banking backend supporting account creation, deposits, withdrawals, money transfers, transaction history, PDF statements, email notifications, and secure password recovery.",

    image: "/images/Banking-Image.png",

    tags: [
      "Java",
      "Spring Boot",
      "JWT",
      "MySQL",
      "iText PDF",
    ],

    live: "https://github.com/rameshpaswan444/Secure-Digital-Banking-System",

    github: "https://github.com/rameshpaswan444/Secure-Digital-Banking-System",
  },

  {
    title: "Smart Vehicle Ticket Booking",

    description:
      "Backend reservation platform with route management, vehicle scheduling, seat booking, real-time availability validation, JWT security, and booking confirmation.",

    image: "/images/Ticket-Booking.png",

    tags: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
    ],

    live: "https://github.com/rameshpaswan444/Smart-Vehicle-Ticket-Booking",

    github: "https://github.com/rameshpaswan444/Smart-Vehicle-Ticket-Booking",
  },

  {
    title: "Shopping Cart",

    description:
      "E-commerce backend implementing product management, shopping cart, order processing, JDBC persistence, JWT authentication, and MySQL integration.",

    image: "/images/Ecommerce-Image.png",

    tags: [
      "Java",
      "Spring Boot",
      "JDBC",
      "JWT",
      "MySQL",
    ],

    live: "https://github.com/rameshpaswan444/Shopping-Cart",

    github: "https://github.com/rameshpaswan444/Shopping-Cart",
  },
];

export const Projects = () => {
  return (
    <section
      id="projects"
      className="py-32 px-6 relative overflow-hidden"
    >
      <div className="container mx-auto">

        {/* Header */}

        <div className="max-w-3xl mb-16">

          <span className="uppercase tracking-widest text-sm text-primary">
            Featured Work
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            Projects that{" "}
            <span className="italic font-serif font-normal">
              make an impact.
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground text-lg">
            A collection of backend systems built using Java,
            Spring Boot, Spring Security, Hibernate,
            JWT Authentication and MySQL.
          </p>

        </div>

        {/* Grid */}

        <div className="grid lg:grid-cols-2 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="group glass rounded-3xl overflow-hidden border border-border hover:border-primary/40 hover:-translate-y-2 transition-all duration-500"
            >

              {/* Image */}

              <div className="overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />

              </div>

              {/* Content */}

              <div className="p-7">

                <div className="flex justify-between items-start">

                  <h3 className="text-2xl font-bold">
                    {project.title}
                  </h3>

                  <div className="flex gap-3">

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      <ArrowUpRight size={20} />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      <Github size={20} />
                    </a>

                  </div>

                </div>

                <p className="mt-5 text-muted-foreground leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-6">

                  {project.tags.map((tag) => (

                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                    >
                      {tag}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};