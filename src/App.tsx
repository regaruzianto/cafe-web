import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Story from './components/Story'
import Why from './components/Why'
import Visit from './components/Visit'
import Reviews from './components/Review'
import Club from './components/Club'
import Footer from './components/Footer'





export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Story />
        <Why />
        <Visit />
        <Reviews />
        <Club />
      </main>
      <Footer />
    </>
  )
}
