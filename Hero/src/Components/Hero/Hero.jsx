import "./Hero.css"
import heroImg from "../../assets/img/hero.png";

function Hero() {
  return (
    <div className='hero'>
        <div className='hero_box'>
            <h3 className='hero_tit'>Pro.Beyond.</h3>
            <h1 className='hero_title'>IPhone 14 <span>Pro</span></h1>
            <p className='hero_text'>Created to change everything for the better. For everyone</p>
            <button className='hero_btn'>Shop Now</button>
        </div>
        <img src={heroImg} alt="iphone" />
    </div>
  )
}

export default Hero