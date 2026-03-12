"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { ArrowRight, Calendar, User } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const blogPosts = [
  {
    title: "La importancia del desarrollo humano en las organizaciones modernas",
    excerpt: "Descubre cómo invertir en el crecimiento personal de tus colaboradores puede transformar tu empresa y aumentar la productividad.",
    author: "Equipo IDHYAL",
    date: "15 Feb 2026",
    category: "Desarrollo Humano"
  },
  {
    title: "Claves para una negociación colectiva exitosa",
    excerpt: "Conoce las mejores prácticas para llevar a cabo revisiones de contrato colectivo que beneficien a todas las partes.",
    author: "Asesoría Legal",
    date: "8 Feb 2026",
    category: "Asesoría Laboral"
  },
  {
    title: "Cómo detectar y desarrollar líderes en tu empresa",
    excerpt: "Aprende las técnicas más efectivas para identificar el potencial de liderazgo y crear programas de desarrollo exitosos.",
    author: "Capacitación",
    date: "28 Ene 2026",
    category: "Liderazgo"
  }
]

export function Blog() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="blog" ref={ref} className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Blog
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
            Artículos y Recursos
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Mantente actualizado con las últimas tendencias en desarrollo humano, 
            asesoría laboral y capacitación empresarial.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <Card className="group h-full border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-0">
                  {/* Category badge */}
                  <div className="p-6 pb-0">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-3.5 w-3.5" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    
                    {/* Read more link */}
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-primary font-medium text-sm cursor-pointer"
                    >
                      Leer más
                      <ArrowRight className="h-4 w-4" />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" asChild>
            <Link href="#" className="group">
              Ver todos los artículos
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
