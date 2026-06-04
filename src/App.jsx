import './App.css'
import { useScrollReveal } from './hooks/useScrollReveal'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ColorsSection from './components/ColorsSection'
import FeaturesSection from './components/FeaturesSection'
import MaterialsSection from './components/MaterialsSection'
import ProductsSection from './components/ProductsSection'
import SpecsSection from './components/SpecsSection'
import SustainSection from './components/SustainSection'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'

export default function App() {
  useScrollReveal()

  return (
    <>
      <Nav />
      <Hero />
      <ProductsSection />
      <ColorsSection />
      <FeaturesSection />
      <MaterialsSection />
      <SpecsSection />
      <SustainSection />
      <CtaSection />
      <Footer />
    </>
  )
}
