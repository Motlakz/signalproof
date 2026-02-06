import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { DemoWalkthrough } from "@/components/landing/demo-walkthrough"
import { PainSolution } from "@/components/landing/pain-solution"
import { Outcomes } from "@/components/landing/outcomes"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <DemoWalkthrough />
        <PainSolution />
        <Outcomes />
      </main>
      <Footer />
    </div>
  )
}
