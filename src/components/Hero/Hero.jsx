import BannerImg from "../../assets/banner-main.png";
import BgShadow from "../../assets/bg-shadow.png";
import "./Hero.css";
const Hero = () => {
    return (
        // <div className={`max-w-[1200px] mx-auto h-[545px] text-center bg-[#1313132f] rounded-2xl`} 
        // style={{ backgroundImage: `url(${BgShadow})` }}>
        //     <img className="max-w-[250px] h-[200px]" src={HeroImg} alt="" />
        //     <h1>hero</h1>
        // </div>
        <div 
      className="max-w-[1350px] mx-auto relative rounded-2xl"
      style={{
        backgroundImage: `url(${BgShadow})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      
      {/* Content */}
      <div className="max-w-[1200px] mx-auto px-4 h-screen relative z-10">
        <div className="flex flex-col items-center justify-center h-full text-center">
          
          {/* CRICKET Tag */}
          <div className="mb-6">
            <span className="text-sm md:text-base font-bold tracking-[0.3em] text-yellow-400">
              <img src={BannerImg} alt="" />
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl mx-auto leading-tight mb-6">
            Assemble Your Ultimate{' '}
            <span className="text-yellow-400">
              Dream 11
            </span>{' '}
            Cricket Team
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Beyond Boundaries <span className="text-yellow-400">•</span> Beyond Limits
          </p>

          {/* CTA Button */}
          <button className="btn btn-warning btn-lg bg-yellow-400 border-0 text-gray-900 hover:bg-yellow-500 px-8 text-lg font-semibold">
            Claim Free Credit
          </button>
        </div>
      </div>
    </div>
    );
};

export default Hero;