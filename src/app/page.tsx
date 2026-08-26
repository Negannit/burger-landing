import Header from '../components/Header'
import Hero from '../components/Hero'
import Story from '../components/Story'
import Kitchen from '../components/Kitchen'
import Menu from '../components/Menu'
import Contacts from '../components/Contacts'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <Kitchen />
        <Menu />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}
