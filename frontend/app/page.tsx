import Background from '@/app/components/layout/Background'
import Navigation from '@/app/components/layout/Navigation'
import Hero from '@/app/components/sections/Hero'
import ServicesCards from '@/app/components/sections/ServicesCards'
import Timeline from '@/app/components/sections/Timeline'
import Footer from '@/app/components/layout/Footer'

export default async function Page() {
  return (
    <>
      {/* Background Effects */}
      <Background />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Services Cards Section */}
      <ServicesCards />

      {/* Methodology / Timeline Section */}
      <Timeline />

      {/* Footer */}
      <Footer />
    </>
  )
}
