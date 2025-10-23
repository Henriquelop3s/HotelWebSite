import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Rooms from '@/components/Rooms'
import Amenities from '@/components/Amenities'
import Gallery from '@/components/Gallery'
import Location from '@/components/Location'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import PreventPullToRefresh from '@/components/PreventPullToRefresh'

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-y-auto overflow-x-hidden" data-scrollable>
      <PreventPullToRefresh />
      <Header />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
    </main>
  )
}


