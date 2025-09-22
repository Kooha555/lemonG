import React from 'react'

const Breath = ({img, indx}) => {
  return (
    
    <div className="relative bg-white/50 rounded-3xl px-10 flex flex-col gap-4 items-center justify-center w-72 h-80">
     {indx==3 ? (<div className="third h-50 w-50"></div>) : (<div style={{backgroundImage:`url(${img})`}} className="h-50 w-50 bg-cover bg-center"></div> )}


    <div className="space-y-3 text-center">
      <h1 className="font-bold">LemonG</h1>
      <p className="text-sm leading-6 opacity-80">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nobis, 
      </p>
    </div>
   </div>
   
  )
}

export default Breath