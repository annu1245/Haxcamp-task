import React from 'react'
import Hero from '../components/sections/Hero'
import Features from '../components/sections/Features'
import SocialProof from '../components/sections/SocialProof'
import CTA from '../components/sections/CTA'
import Footer from '../components/layout/Footer'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Features/>
        <SocialProof/>
        <CTA/>
        <Footer/>
    </div>
  )
}

export default Home