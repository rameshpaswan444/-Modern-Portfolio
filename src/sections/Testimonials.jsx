import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
    {
        quote: "Ramesh is one of the talented engineer I'have worked with. His attention to the project is awesome.",
        author: "Rajan Neau",
        role: "Senior Developer",
        avatar: "",
    },
     {
        quote: "Ramesh's expertise in Java and React helped us rebuild our entire applications ontime .",
        author: "Sujan Neau",
        role: "Mid-level Developer",
        avatar: "",
    }
]

export const Testimonials = () => {
    const [activeIdx, setActiveIdx]= useState(0);

    const next = ()=>{
        setActiveIdx((prev)=>(prev + 1) % testimonials.length)

    }
    const prev = ()=>{
          setActiveIdx((prev)=>(prev - 1 + testimonials.length) % testimonials.length)


    }
    return (
        <section id="testimonials" className="py-32 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/4 w-800px h-800px bg-primary/5 rounded-full blur-3xl -translate-y-1/2"/>
            
        <div className="container mx-auto px-6 relative z-10">
            {/* section header */}
            <div className="text-center mx-auto max-w-3xl mb-16">
            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">What People Say</span>
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground ">Kind words from {""} <span className="font-serif italic font-normal" >amazing people.

                    </span>
                    </h2>
                    {/* Testimonail carousel */}
                    <div className="max-w-4xl mx-auto">
                        <div className="relative">
                            {/* main testimonial */}
                            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in">
                                <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                                    <Quote  className="w-6 h-6 text-primary-foreground"/>
                                </div>
                                <blockquote className=" text-xl md:text-2xl font-medium leading-relaxed mb-8 pt-4">
                                    "{testimonials[activeIdx].quote}"
                                </blockquote>
                                <div className="flex items-center gap-4">
                                    <img src={testimonials[activeIdx].avatar}  
                                    className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                                    />
                                    <div>
                                        <div className="font-semibold">
                                             {testimonials[activeIdx].author}
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                            {testimonials[activeIdx].role}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Testimonails navigation */}
                            <div className="flex itmes-center justify-center gap-4 mt-8">

                           
                        
                           <button className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all" onClick={prev}>
                            <ChevronLeft/>
                           </button>
                           <div className="flex gap-2">
                            {testimonials.map((_, idx)=>(
                                <button 
                                onClick={()=>setActiveIdx(idx)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeIdx ? "w-8 bg-primary":"bg-muted-foreground/30 hover:bg-primary-foreground/50"

                                }` }
                           
                            />
                            ))}
                           </div>
                           <button onClick={next} className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all">
                            <ChevronRight/>
                           </button>
                            </div>
                        </div>
                    </div>
                    </div>

        </div>

        </section>

    )
};