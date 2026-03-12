"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { 
  Users, 
  GraduationCap, 
  Scale, 
  UserPlus, 
  ClipboardCheck, 
  Star, 
  Handshake, 
  Building2,
  Award 
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Users,
    title: "Desarrollo Humano",
    description: "Programas integrales para el crecimiento personal y profesional de los colaboradores."
  },
  {
    icon: GraduationCap,
    title: "Desarrollo de Habilidades",
    description: "Capacitación especializada con metodología para adultos y transferencia al puesto."
  },
  {
    icon: Scale,
    title: "Conocimientos Legales-Laborales-Sindicales",
    description: "Asesoría en temas legales, laborales y sindicales con abogados especializados."
  },
  {
    icon: UserPlus,
    title: "Inducción al Puesto",
    description: "Programas de integración para nuevos colaboradores adaptados a cada industria."
  },
  {
    icon: ClipboardCheck,
    title: "Diagnóstico Laboral",
    description: "Análisis completo del ambiente laboral para identificar áreas de mejora."
  },
  {
    icon: Star,
    title: "Detección de Líderes",
    description: "Identificación y desarrollo del talento con potencial de liderazgo."
  },
  {
    icon: Handshake,
    title: "Asesoría en Conflictos de Equipos",
    description: "Resolución de conflictos de equipos y mediación laboral profesional."
  },
  {
    icon: Building2,
    title: "Cultura y Clima Laboral",
    description: "Asesoría y capacitación para construir ambientes de trabajo positivos."
  },
]

const additionalServices = [
  "Servicio de DNC (Detección de Necesidades de Capacitación)",
  "Desarrollo de Programas y Materiales para diferentes niveles",
  "Train de trainers en programas específicos",
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="servicios" ref={ref} className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
            Áreas Prioritarias
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Contamos con programas establecidos que se adaptan a cada industria y también 
            diseñamos programas de acuerdo a las necesidades de cada organización basados en competencias.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
            >
              <Card className="group h-full border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 bg-card">
                <CardContent className="p-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                  >
                    <service.icon className="h-7 w-7" />
                  </motion.div>
                  <h3 className="mb-3 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Badge de diplomas */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-10"
        >
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="flex-shrink-0">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center"
              >
                <Award className="h-10 w-10 text-primary-foreground" />
              </motion.div>
            </div>
            <div className="text-center md:text-left flex-1">
              <h3 className="text-xl font-bold text-foreground mb-2">
                Brindamos Diplomas con Valor Curricular
              </h3>
              <p className="text-muted-foreground">
                Todos nuestros cursos tienen metodología pensada en el aprendizaje de adultos 
                y cuentan con transferencia al puesto de trabajo.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Otros servicios */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <h3 className="text-xl font-semibold text-foreground mb-6">Otros Servicios</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                className="bg-secondary text-secondary-foreground px-5 py-3 rounded-full text-sm font-medium"
              >
                {service}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
