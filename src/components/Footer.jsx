import { FaSquareFacebook } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io5";
import { FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="h-25 bg-amber-300/70">
      <ul className="flex justify-center gap-10 pt-5 pb-3 ">
        <li><FaSquareFacebook /></li>
        <li><IoLogoInstagram /></li>
        <li><FaTiktok /></li>
      </ul>
  <h1 className="text-center">LemonG 111/1 Saiburi Pattani 94110</h1>
  <h1 className="text-center ">lemonG@gmail.com</h1>

    </div>
  )
}

export default Footer