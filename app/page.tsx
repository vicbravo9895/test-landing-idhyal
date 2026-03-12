import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { WhatWeDo } from "@/components/what-we-do"
import { Services } from "@/components/services"
import { Advisory } from "@/components/advisory"
import { Blog } from "@/components/blog"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <WhatWeDo />
      <Services />
      <Advisory />
      <Blog />
      <Contact />
      <Footer />
    </main>
  )
}
