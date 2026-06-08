import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Metrics from '@/components/Metrics'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import GlobalFootprint from '@/components/GlobalFootprint'
import Education from '@/components/Education'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-[#FAFAFA] min-h-screen">
      <Navigation />
      <Hero />
      <div className="divider" />
      <Metrics />
      <div className="divider" />
      <Experience />
      <div className="divider" />
      <Projects />
      <div className="divider" />
      <GlobalFootprint />
      <div className="divider" />
      <Education />
      <Footer />
    </main>
  )
}
