"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "motion/react"
import { FileText, Calendar, BookOpen, Building, Users, CheckCircle } from "lucide-react"

const advisoryServices = [
  {
    icon: Users,
    title: "Contrato Colectivo",
    description: "Administración y participación activa en las Revisiones de Contrato Colectivo"
  },
  {
    icon: Building,
    title: "Documentación Laboral",
    description: "Elaboración y depósito de las documentaciones requeridas ante las Autoridades del Trabajo"
  },
  {
    icon: BookOpen,
    title: "Reglamento Interior de Trabajo",
    description: "Asesoría en la elaboración del Reglamento Interior de Trabajo"
  },
  {
    icon: Calendar,
    title: "Eventos de Integración",
    description: "Promoción de eventos que fomentan la integración del equipo"
  },
  {
    icon: FileText,
    title: "Apoyo Legal",
    description: "Asesoría legal especializada en el ámbito laboral-sindical"
  }
]

export function Advisory() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="asesoria" ref={ref} className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative order-last lg:order-first"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/consulting.jpg"
                alt="Consultoría empresarial IDHYAL"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl shadow-xl border border-border hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">100%</p>
                  <p className="text-sm text-muted-foreground">Armonía Laboral</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Servicios Especializados
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Asesoría Laboral
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Organizar, mantener y desarrollar comunidades de trabajo sanas en sus relaciones 
              laborales. Contamos con abogados especializados y con amplia trayectoria en el 
              ámbito laboral-sindical, quienes podrán asesorarles en los distintos procesos 
              que se viven en las organizaciones actuales.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Contribuimos con las organizaciones en el establecimiento de las condiciones 
              laborales dinámicas que permanezcan en el tiempo y que sean flexibles para 
              adecuarse a las circunstancias presentes y futuras.
            </p>

            <div className="space-y-4">
              {advisoryServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-card hover:shadow-md border border-border hover:border-primary/20 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 h-11 w-11 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
