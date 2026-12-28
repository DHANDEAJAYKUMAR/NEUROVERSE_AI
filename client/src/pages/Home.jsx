import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Samples from '../components/Samples'
import Steps from '../components/Steps'
import Plans from '../components/Plans'
import Footer from '../components/Footer'

const Home = () => {
    const { hash } = useLocation()

    // A link like /#plans from another page opens the home page at that part.
    useEffect(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView()
    }, [hash])

    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Samples />
                <Steps />
                <Plans />
            </main>
            <Footer />
        </>
    )
}

export default Home
