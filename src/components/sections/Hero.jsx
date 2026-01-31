import React from 'react'

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-32">
        <div className='max-w-6xl mx-auto text-center px-6'>
            <h1 className='text-5xl font-bold mb-6'>
                Build fast Launch smart
            </h1>
            <p className="text-xl mb-10">
                A modern platform designed to help teams ship better products faster.
            </p>
            <button className='bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-md font-medium transition duration-200'>
                Get started
            </button>
        </div>
    </section>
  )
}

export default Hero