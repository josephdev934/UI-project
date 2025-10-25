import HeroImg from './assets/Screenshot.png';

const Hero = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative mt-[120px] mb-[200px] w-full max-w-[1200px] mx-auto flex flex-col md:flex-row items-center md:items-start px-6 md:px-0">
        {/* Left side: text */}
        <div className="hero-content w-full md:w-1/2 md:pr-10 flex flex-col justify-start h-full z-10 mt-10 md:mt-[250px] text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#203455] mb-6 leading-tight">
            SIMPLEST WAY <br /> TO BUILD TOOLS
          </h1>
          <p className="text-base sm:text-lg text-black mb-8 max-w-md mx-auto md:mx-0">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
          <a
            href="#get-started"
            className="bg-[#2C38FF] text-white font-[600] py-3 px-8 sm:px-10 rounded-[20px] shadow-lg hover:bg-white hover:text-[#2C38FF] transition-all w-max mx-auto md:mx-0"
          >
            Get Started Now
          </a>
        </div>

        {/* Right side: hero image */}
        <div className="relative w-full md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0">
          <img
            src={HeroImg}
            alt="Hero Image"
            className="w-[90%] sm:w-[80%] md:w-[600px] lg:w-[1200px] xl:w-[800px] h-auto rounded-lg"
          />
        </div>
      </section>

      {/* Trusted brands */}
      <div className="mt-[150px] px-6">
        <p className="text-center text-[#1F2584] text-2xl sm:text-3xl md:text-[30px] font-semibold">
          TRUSTED BY MOST POPULAR BRANDS
        </p>

        <ul className="flex justify-center items-center gap-6 sm:gap-10 mt-6 flex-wrap">
          {/* Microsoft */}
          <li className="flex items-center gap-2 text-lg sm:text-2xl font-[700] text-gray-700">
            <svg className="w-6 sm:w-7 h-6 sm:h-7 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M96 96L310.6 96L310.6 310.6L96 310.6L96 96zM329.4 96L544 96L544 310.6L329.4 310.6L329.4 96zM96 329.4L310.6 329.4L310.6 544L96 544L96 329.4zM329.4 329.4L544 329.4L544 544L329.4 544L329.4 329.4z"/>
            </svg>
            Microsoft
          </li>

          {/* Adobe */}
          <li className="flex items-center gap-2 text-lg sm:text-2xl font-[700] text-gray-700">
            <svg className="w-6 sm:w-7 h-6 sm:h-7 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
              <path d="M0 32L64 480 384 480 448 32H0zm364.8 96l-32 96-32-96h64zm-198.4 0l-32 96-32-96h64z"/>
            </svg>
            Adobe
          </li>

          {/* LinkedIn */}
          <li className="flex items-center gap-2 text-lg sm:text-2xl font-[700] text-gray-700">
            <svg className="w-6 sm:w-7 h-6 sm:h-7 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
              <path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"/>
            </svg>
            LinkedIn
          </li>

          {/* Dribbble */}
          <li className="flex items-center gap-2 text-lg sm:text-2xl font-[700] text-gray-700">
            <svg className="w-6 sm:w-7 h-6 sm:h-7 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
              <path d="M256 8C119.1 8 8 119.1 8 256s111.1 248 248 248 248-111.1 248-248S392.9 8 256 8zm149.5 133.2c43.3 57 57.2 124 57.7 129.2-13.5 3.9-88.2 23-136.5 16-4.6-11-8.6-22.4-12.8-33.7 54.3-22.7 88.5-61.6 91.6-111.5z"/>
            </svg>
            Dribbble
          </li>
        </ul>
      </div>
    </>
  );
};

export default Hero;
