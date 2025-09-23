import floral from "../assets/floral.png";
import breath from "../assets/breath2.png";
import balm from "../assets/balm.png";
import coils from "../assets/coils.png";
import dish from "../assets/dish-soap.png";
import Breath from "./Breath";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";



const Hero = () => {

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger,Flip)
//second GSAP
    gsap.context(()=>{
//capture state of .second

    const secondState = Flip.getState(".second")
    const thirdState = Flip.getState(".third")

    // flip animation
    const flipConfig ={
      rotate: -360,
      ease:"none",
      duration: 1,
    }

    const tl = gsap.timeline({
      scrollTrigger:{
        trigger:".second-1",
        start: "clamp(top center)",
        endTrigger:".third",
        end : "clamp(center top)",
        scrub:1,
        ease: "none",
      },
    })

    // first flip
    tl.add(Flip.fit(".breath", secondState, flipConfig))

    //second flip
    tl.add(Flip.fit(".breath", thirdState, flipConfig))
    })
  })
  return (
    <>
      <section className="relative h-screen selection-1 bg-gradient-to-t from-[#e7f759] via-[#3EA829] to-[#18b12c] ">
        <div
          style={{backgroundImage: `url(${floral})`}}
          className="absolute top-0 left-1 bg-no-repeat w-full h-full">
        </div>
        <div className="flex justify-center items-center h-full">
          <div className="text-amber-300 font-bold flex text-[10rem] ">
            <h1 className="">Lemon</h1>
            <h1>G</h1>
          </div>
          <div style={{backgroundImage: `url(${breath})`}}
          className="breath absolute bg-cover bg-center h-96 w-96 -translate-x-10 z-30"></div>

        </div>
      </section>

      <section className="h-screen relative bg-gradient-to-b from-[#E7FD7B] via-[#A0FD8A] to-[#A5FF90]">
        <div className="h-full flex items-center justify-center">
          <div className="flex 1/2">
            <div className="absolute top-1/2 left-1/12 -translate-y-1/2 h-90 w-90 second"></div>
            <div className="flex-1/2 p-y-30 pl-30 ml-40 space-y-4 w-300">
            <h2 className="text-4xl font-bold">
            wellness starts at home 
            </h2>
            <p className="leading-7 opacity-50 text-3xl">“Our herbal products are crafted from carefully selected natural ingredients, blending traditional wisdom with modern living. They are safe, eco-friendly, and designed to bring balance, beauty, and well-being into everyday life.”</p>
          </div>
          </div>
        </div>
      </section>

      <section className="">
        <div className="text-3xl text-center bg-[#9afd7c] pt-20">Recommend</div>
        <div className=" gap-14 relative flex items-center justify-center h-screen bg-gradient-to-t from-[#E7FD7B] via-[#dffd71] to-[#9afd7c]">
          <Breath img={balm} indx="1" />
          <Breath img={coils} indx="2" />
          <Breath img={dish} indx="3" />
        </div>
      </section>
    
    </>
  )
}

export default Hero