import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Announcements from './components/Announcements'
import Gallery from './components/Gallery'
import Posts from './components/Posts'
import About from './components/About'
import Committee from './components/Committee'
import Events from './components/Events'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Announcements />
        <Gallery />
        <Posts />
        <About />
        <Committee />
        <Events />
      </main>
      <Footer />
    </div>
  )
}
