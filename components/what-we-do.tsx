"use client"

import { motion } from "motion/react"
import { Target, Eye, Heart, Award, Users } from "lucide-react"
import { useInView } from "motion/react"
import { useRef } from "react"

const values = [
  "Desarrollo Humano con excelencia",
  "Justicia con responsabilidad",
  "Austeridad con eficiencia",
  "Lealtad con honestidad",
  "Servicio con calidad",
]

const stats = [
  { value: "30+", label: "Años de experiencia" },
  { value: "100+", label: "Empresas atendidas" },
  { value: "32", label: "Estados con cobertura" },
  { value: "1000+", label: "Profesionales capacitados" },
]

export function WhatWeDo() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="que-hacemos" ref={ref} className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Conócenos</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
            ¿Qué Hacemos?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            El Instituto de Desarrollo Humano y Asesoría Laboral, IDHYAL, es una organización 
            legalmente constituida y con presencia en toda la República Mexicana, dedicada a 
            brindar servicios de Asesoría Laboral y Capacitación.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Misión */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card rounded-2xl p-8 shadow-lg border border-border"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Target className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Misión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Aportar con calidad, servicios de Asesoría, Capacitación y Comunicación a los 
              factores de la producción, para propiciar la armonía en las relaciones de trabajo.
            </p>
          </motion.div>

          {/* Visión */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-card rounded-2xl p-8 shadow-lg border border-border"
          >
            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
              <Eye className="h-7 w-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Visión</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser la mejor Organización de Asesoría Laboral y Desarrollo Humano en América Latina.
            </p>
          </motion.div>
        </div>

        {/* Valores */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
              <Heart className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Nuestros Valores</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {values.map((value, index) => (
              <motion.div
                key={value}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-3 bg-secondary/50 rounded-lg px-4 py-3"
              >
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-foreground/90">{value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Por qué elegirnos */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <Award className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-bold text-foreground">¿Por Qué Elegirnos?</h3>
          </div>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-4xl mx-auto">
            Estamos convencidos de que las organizaciones exitosas son las que se ocupan de que 
            su personal siga creciendo. Es por ello que nos preocupamos por fortalecer el recurso 
            humano vital para su empresa, implementando procesos de desarrollo y capacitación de 
            acuerdo a sus necesidades y asegurando siempre la efectividad de nuestros procesos.
          </p>
        </motion.div>

        {/* Objetivo */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-10 mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <Users className="h-8 w-8" />
            <h3 className="text-2xl font-bold">Nuestro Objetivo</h3>
          </div>
          <p className="text-primary-foreground/90 leading-relaxed mb-6">
            Entrenar y desarrollar a: Trabajadores, Líderes formales e informales, Delegados y 
            Miembros de Comités Sindicales, Comisiones Mixtas, Asesores Sindicales, Team leaders, 
            Supervisores, Mandos medios y Gerentes.
          </p>
          <p className="text-primary-foreground/90 leading-relaxed">
            En cuanto a: conocimientos, habilidades y actitudes que los lleven a destacar, siendo 
            personas de excelencia, trabajadores de excelencia y ciudadanos de excelencia.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              className="text-center p-6 bg-card rounded-xl border border-border"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
