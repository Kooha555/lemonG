import { AiFillFacebook } from "react-icons/ai";
import { IoLogoInstagram } from "react-icons/io5";
import { FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="h-20 bg-amber-300/70">
      <ul className="flex justify-center gap-10 pt-5  ">
        <li className=""><AiFillFacebook /></li>
        <li><IoLogoInstagram /></li>
        <li><FaTiktok /></li>
      </ul>
    </div>
  )
}

export default Footer