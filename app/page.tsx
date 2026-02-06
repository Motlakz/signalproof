import { Navbar } from "@/components/marketing/navbar"
import { Hero } from "@/components/marketing/hero"
import { DemoWalkthrough } from "@/components/marketing/demo-walkthrough"
import { PainSolution } from "@/components/marketing/pain-solution"
import { Outcomes } from "@/components/marketing/outcomes"
import { Footer } from "@/components/marketing/footer"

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
