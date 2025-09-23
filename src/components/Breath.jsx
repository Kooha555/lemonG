import React from 'react'
import { Button } from './ui/button'
import { Link } from 'react-router-dom'

const Breath = ({img, indx, name, desc}) => {
  return (
    
    <div className="relative bg-amber-300/50 rounded-3xl px-10 flex flex-col gap-4 items-center justify-center w-72 h-100 shadow-md">
     {indx==3 ? (<div className="third h-50 w-50"></div>) : (<div style={{backgroundImage:`url(${img})`}} className="h-50 w-50 bg-cover bg-center"></div> )}


    <div className="space-y-3 text-center">
      <h1 className="font-bold">{name}</h1>
      <p className="text-md leading-6 opacity-80 line-clamp-2">{desc}</p>
      <Link to="/products"><Button className="bg-amber-800/50 hover:bg-amber-950/80 hover:text-white shadow-md w-full">see more</Button></Link>
    </div>
   </div>
   
  )
}

export default Breath