import "./Navbar.css";
import { FaRegHeart } from "react-icons/fa";
import { SlBasket } from "react-icons/sl";
import { CgProfile } from "react-icons/cg";
import { IoMdSearch } from "react-icons/io";

function Hero() {
  return (
    <div className="hero container">
      <div className="hero_1">
        <h1 className="h1">cyber</h1>
      </div>
      <div className="search">
        <IoMdSearch className="search_1" />
        <input placeholder="Search" type="text" />
      </div>
      <div className="h3_lar">
        <h3 className="h3_1">Home</h3>
        <h3 className="h3_2">About</h3>
        <h3 className="h3_3">Contact Us</h3>
        <h3 className="h3_4">Blog</h3>
      </div>
      <div className="icons">
        <FaRegHeart />
        <SlBasket />
        <CgProfile />
      </div>
    </div>
  );
}

export default Hero;
