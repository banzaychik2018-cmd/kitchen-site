import Hero from "./components/Hero"
import Configurator from "./components/Configurator"
import Novelties from "./components/Novelties"
import Articles from "./components/Articles"
import Header from "./components/Header"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Configurator />
        <Novelties />
        <Articles />
      </main>
      <Footer />
    </>
  )
}