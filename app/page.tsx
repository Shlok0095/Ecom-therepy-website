import Capabilities from '@/components/home/Capabilities'
import Hero from '@/components/home/Hero'
import Rhythm from '@/components/home/Rhythm'
import Technologies from '@/components/home/Technologies'
import WhyUs from '@/components/home/WhyUs'
import CtaBand from '@/components/site/CtaBand'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <WhyUs />
      <Technologies />
      <Rhythm />
      <CtaBand />
    </>
  )
}
