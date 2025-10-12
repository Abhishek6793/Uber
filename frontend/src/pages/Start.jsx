import React from 'react'
import { Link } from 'react-router-dom'

const Start = () => {
  return (
    <div className="relative h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('https://imgs.search.brave.com/chthFv3VPddJ2XI3E724abxS20c1r49gDstZdFNJ8j8/rs:fit:860:0:0:0/g:ce/aHR0cDovL3d3dy5y/YXRlZGRyaXZpbmcu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDIzLzExL1JlZC1h/bWJlci10cmFmZmlj/LWxpZ2h0LTgxOXgx/MDI0LmpwZw')`
      }}
    >
      {/* Gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Uber white logo */}
      <div className="relative z-10 pt-8 pl-8">
        <img
          className="w-28"
          src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
          alt="Uber White Logo"
        />
      </div>

      {/* Content box */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md rounded-lg shadow-lg p-6 w-[90%] max-w-md text-center z-10">
        <h2 className="text-3xl font-bold text-gray-900">Get Started with Uber</h2>
        <Link
          to="/login"
          className="flex items-center justify-center w-full bg-black text-white py-3 rounded-lg mt-5 hover:bg-gray-900 transition-all duration-200"
        >
          Continue
        </Link>
      </div>
    </div>
  )
}

export default Start
