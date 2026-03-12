"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "motion/react"
import { Phone, Mail, MapPin, Facebook, Linkedin, Youtube } from "lucide-react"

const quickLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#que-hacemos", label: "Qué Hacemos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#asesoria", label: "Asesoría Laboral" },
  { href: "#blog", label: "Blog" },
  { href: "#contacto", label: "Contacto" },
]

const services = [
  "Desarrollo Humano",
  "Capacitación Empresarial",
  "Asesoría Laboral",
  "Diagnóstico Laboral",
  "Detección de Líderes",
  "Cultura y Clima Laboral",
]

export function Footer() {
  return (
    <footer className="bg-secondary/80 dark:bg-card pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/images/logo.png"
                alt="IDHYAL"
                width={160}
                height={50}
                className="h-12 w-auto dark:brightness-110"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Idealiza tu futuro con nosotros. Transformamos equipos de trabajo 
              en comunidades de alto rendimiento.
            </p>
            <p className="text-sm text-primary font-medium italic">
              Educar y Crecer para Trascender
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Servicios
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-sm text-muted-foreground">
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <a 
                  href="tel:+528120889700" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  01 (81) 2088 9700
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <a 
                  href="mailto:contacto@idhyal.com" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  contacto@idhyal.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  Monterrey, Nuevo León, México
                </span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-border"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} IDHYAL - Instituto de Desarrollo Humano y Asesoría Laboral. 
              Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link 
                href="#" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Aviso de Privacidad
              </Link>
              <Link 
                href="#" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Términos y Condiciones
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
