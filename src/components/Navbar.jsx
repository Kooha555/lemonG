import React from 'react'
import { Link } from 'react-router-dom'
import { GiShoppingCart } from "react-icons/gi";
import { Button } from './ui/button';
import { BiSearch } from "react-icons/bi";

const Navbar = () => {
  return (
    <nav className="bg-amber-400/80 p-4 flex justify-between shadow-md fixed w-full z-100">
        <div className="text-2xl flex">
          <img className="w-10" src="lemongrassicon.png" />
          <Link to="/"><span>LemonG</span></Link>
          </div>
        
        <ul className="flex text-xl gap-4">
          <Link to="/products"><li>products</li></Link>
          <Link to="/aboutus#about"><li>About us</li></Link>
          <Link to="/aboutus#contact"><li>Contact</li></Link>
           <div className="flex gap-4 ">
          <input className="rounded-sm w-50 bg-[#f6f884] mb-4 shadow-inner focus:ring-0 focus:outline-none pl-2 text-xl" type="text" placeholder="search..." />
          <BiSearch className="text-3xl" />

        </div>
        </ul>

       

        <ul className="flex gap-5">
          <Link to="/cart"><li className="text-3xl"><GiShoppingCart /></li></Link>
          <li>
            <Link to="/login"><Button className="text hover:bg-amber-950/80 hover:text-white shadow-md w-30" variant="ghost">login</Button></Link></li>
        </ul>
      
      
    </nav>
  )
}

export default Navbar