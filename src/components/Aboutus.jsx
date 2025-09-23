import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"


const images = [
    "/allproducts.png",
    "/cutelemongrass.png",
    "/garden.png",
  ]

const Aboutus = () => {
  
 const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 3000) // 👉 เปลี่ยนทุก 3 วิ
    return () => clearInterval(interval)
  }, [])

  const contact = useLocation()

  useEffect(() => {
    if (contact.hash) {
      const element = document.querySelector(contact.hash)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }, [contact])

  const aboutus = useLocation()

  useEffect(() => {
    if (aboutus.hash) {
      const element = document.querySelector(aboutus.hash)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }, [aboutus])


  return (
    <>
    <div id="about" className="relative
     flex min-h-screen justify-center items-center p-20 bg-gradient-to-tr from-[#98f759] via-[#f3fc80] to-[#b0ff91]">
      <div className="flex-1 p-10">
        <h1 className=" text-3xl text-center pb-10">About Us</h1>

At LemonG, we believe in the power of nature to bring balance, wellness, and harmony into everyday life. Our products are carefully crafted from 100% natural lemongrass, sustainably sourced from local farms where tradition meets innovation.

Lemongrass has long been valued for its refreshing aroma, soothing properties, and natural health benefits. Inspired by this heritage, we transform this remarkable plant into a wide range of products — from essential oils and herbal teas to skincare and wellness solutions.
      </div>

    <div className="flex-1 relative w-full h-[700px] overflow-hidden rounded-2xl shadow-lg">
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt="Slideshow"
          className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* จุดบอกตำแหน่ง */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${
              index === current ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
    </div>
    <div className="flex justify-center items-center p-20 bg-gradient-to-tr from-[#98f759] via-[#f3fc80] to-[#b0ff91]">
      <div>
        <img src="/map.png" alt="map" className="flex-1 w-full h-[700px] rounded-2xl"/>
      </div>
      <section className="flex-1 p-10">
      <h1 id="contact" className="text-center text-3xl pb-10">Our location</h1>
        <p>

Our lemongrass is grown in the heart of lush green fields, where the soil is rich and the climate is perfect for cultivating natural herbs. Located in a region known for its fertile land and sustainable farming practices, our farms provide the ideal environment for producing high-quality lemongrass.</p>

      </section>
      </div>
    </>
  )
}

export default Aboutus