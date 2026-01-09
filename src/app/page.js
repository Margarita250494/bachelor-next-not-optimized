
import Footer from '@/Components/Footer'
import Doctors from '@/Components/Doctors'
import Reviews from '@/Components/Reviews'
import BookAppointment from '@/Components/BookAppointment'
import About from '@/Components/About'
import Info from '@/Components/Info'
import Hero from '@/Components/Hero'
import Navbar from '@/Components/Navbar'

export default function Home() {
  return (
    <div className="home-section">
      <Navbar />
      <Hero />
      <Info />
      <About />
      <BookAppointment />
      <Reviews />
      <Doctors />
      <Footer />
    </div>
  );
}
