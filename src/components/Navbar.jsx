import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-amber-400/80 p-4 flex justify-between shadow-md fixed w-full z-100">
        <div className="text-white text-2xl flex">
          <img className="w-10" src="lemongrassicon.png" />
          <Link to="/"><span>LemonG</span></Link>
          </div>
        <div>
        <ul className="flex text-white text-xl gap-4">
          <Link to="/products"><li>products</li></Link>
          <Link><li>About us</li></Link>
          <Link><li>Contact</li></Link>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar