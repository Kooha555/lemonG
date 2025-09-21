import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-amber-400/80 p-4 flex justify-between shadow-md fixed w-full z-100">
        <div className="text-white text-2xl flex">
          <img className="w-10" src="lemongrassicon.png" />
          <span>LemonG</span>
          </div>
        <div>
        <ul className="flex text-white text-xl gap-4">
          <li>products</li>
          <li>About us</li>
          <li>Contact</li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar