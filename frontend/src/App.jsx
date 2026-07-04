import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PromoBar from './components/PromoBar'
import About from './components/About'
import Services from './components/Services'
import WorkShowcase from './components/WorkShowcase'
import RealProducts from './components/RealProducts'
import Industries from './components/Industries'
import TechStack from './components/TechStack'
import Pricing from './components/Pricing'
import Founder from './components/Founder'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'
import ScrollTop from './components/ScrollTop'
import AnimatedAd from './components/AnimatedAd'

export default function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ style: { background: '#0f1422', color: '#eef0f8', border: '1px solid rgba(99,102,241,0.3)' } }} />
      <Navbar />
      <Hero />
      <PromoBar />
      <About />
      <Services />
      <AnimatedAd />
      <RealProducts />
      <Industries />
      <WorkShowcase />
      <TechStack />
      <Pricing />
      <Founder />
      <Testimonials />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
      <ChatBot />
      <ScrollTop />
    </>
  )
}
