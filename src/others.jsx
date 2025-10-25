import { useRef, useState } from "react";
import img1 from './assets/Code.png';
import img2 from './assets/Workspace.png';
import img3 from './assets/Services.png';
import img4 from './assets/Broken-Computer.png';
import VideoThumbnail1 from "./assets/video-thumbnail1.png"; // thumbnail
import VideoThumbnail2 from "./assets/video-thumbnail2.png"; // thumbnail
import smallIMG1 from "./assets/Wish-List.png"; // video file
import smallIMG2 from "./assets/Communication.png"; // video file
import smallIMG3 from "./assets/Synchronize.png"; // video file
import Screenshot2 from './assets/Screenshot2.png';
import Rectangle1 from './assets/Rectangle-15.png';
import Rectangle2 from './assets/Rectangle-18.png';
import Rectangle3 from './assets/Rectangle-16.png';
import Rectangle4 from './assets/Rectangle-17.png';
import Rectangle5 from './assets/Rectangle-19.png';
import workIMG1 from './assets/unsplash1.png';
import workIMG2 from './assets/unsplash2.png';
import workIMG3 from './assets/unsplash3.png';
import Question from './assets/question.png';

const items = [
  { title: "Clean code", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo aperiam aut nemo. Labore sequi quia suscipit distinctio quo ut quidem assumenda, voluptate reprehenderit excepturi enim molestiae neque itaque  animi aliquid.", img: img1 },
  { title: "Workspace Setup", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo aperiam aut nemo. Labore sequi quia suscipit distinctio quo ut quidem assumenda, voluptate reprehenderit excepturi enim molestiae neque itaque  animi aliquid.", img: img2 },
  { title: "Services", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo aperiam aut nemo. Labore sequi quia suscipit distinctio quo ut quidem assumenda, voluptate reprehenderit excepturi enim molestiae neque itaque  animi aliquid.", img: img3 },
  { title: "Broken Computer", description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo aperiam aut nemo. Labore sequi quia suscipit distinctio quo ut quidem assumenda, voluptate reprehenderit excepturi enim molestiae neque itaque  animi aliquid.", img: img4 },
];


const Others = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playVideo = () => {
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const closeVideo = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <>
     {/* Cards Section */}
<div className='flex flex-wrap justify-center items-start gap-6 sm:gap-10 lg:gap-20 mt-[100px] px-4 sm:px-6 lg:px-10'>
  {items.map((item, index) => (
    <div
      key={index}
      className={`border shadow-[0_15px_16px_black] w-full sm:w-[200px] p-4 flex flex-col items-start ${index === 1 || index === 3 ? 'mt-8 sm:mt-16' : ''}`}
    >
      <img src={item.img} alt={item.title} className='mb-4 w-full h-auto' />
      <h3 className='font-[500] text-xl sm:text-2xl mb-2'>{item.title}</h3>
      <p className='text-sm sm:text-base'>{item.description}</p>
    </div>
  ))}
</div>

{/* Video Section */}
<div className="mt-[200px] w-full max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-6 sm:gap-10 lg:gap-20 px-4 sm:px-6 lg:px-10">
  {/* Left side: text */}
  <div className="flex flex-col items-start md:w-1/2">
    <h2 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center gap-4">
      How it Works?
    </h2>
    <p className="text-gray-700 text-sm sm:text-base">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo
      aperiam aut nemo. Labore sequi quia suscipit distinctio quo ut quidem
      assumenda, voluptate reprehenderit excepturi enim molestiae neque itaque
      animi aliquid.
    </p>
    <button
      onClick={playVideo}
      className="bg-[#2C38FF] text-white px-4 py-2 mt-4 rounded-tr-[20px] rounded-bl-[20px] shadow-lg hover:bg-white hover:text-[#2C38FF] transition"
    >
      Watch Now
    </button>
  </div>

  {/* Right side: video thumbnail with overlay play button */}
  <div className="relative md:w-1/2 w-full cursor-pointer mt-6 md:mt-0" onClick={playVideo}>
    <div className="relative border-dotted border-t-4 border-r-4 border-blue-500 rounded-tr-[100px] pt-6 px-2">
      <img
        src={VideoThumbnail1}
        alt="Video Thumbnail"
        className="shadow-lg w-full rounded-tr-[100px] rounded-bl-[100px]"
      />
    </div>
    <div className="absolute inset-0 flex justify-center items-center">
      <div className="bg-white bg-opacity-70 rounded-full p-4 shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-[#2C38FF]"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M3 22v-20l18 10-18 10z" />
        </svg>
      </div>
    </div>
  </div>
</div>

{/* Second Video Section */}
<div className="mt-[200px] w-full max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-6 sm:gap-10 lg:gap-20 px-4 sm:px-6 lg:px-10">
  {/* Left side: video thumbnail */}
  <div className="relative md:w-1/2 w-full cursor-pointer mt-6 md:mt-0" onClick={playVideo}>
    <div className="relative border-dotted border-t-4 border-l-4 border-blue-500 rounded-tl-[100px] pt-6 px-2">
      <img
        src={VideoThumbnail2}
        alt="Video Thumbnail"
        className="shadow-lg w-full rounded-tl-[100px] rounded-br-[100px]"
      />
    </div>
    <div className="absolute inset-0 flex justify-center items-center">
      <div className="bg-white bg-opacity-70 rounded-full p-4 shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-[#2C38FF]"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M3 22v-20l18 10-18 10z" />
        </svg>
      </div>
    </div>
  </div>

  {/* Right side: text */}
  <div className="flex flex-col items-start md:w-1/2 mt-6 md:mt-0">
    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-[800] mb-4">Help you achieve more</h2>
    <p className="text-gray-700 text-sm sm:text-base">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo
      aperiam aut nemo. Labore sequi quia suscipit distinctio quo ut quidem
      assumenda, voluptate reprehenderit excepturi enim molestiae neque itaque
      animi aliquid.
    </p>
    <button
      onClick={playVideo}
      className="bg-[#2C38FF] text-white px-4 py-2 mt-4 rounded-tr-[20px] rounded-bl-[20px] shadow-lg hover:bg-white hover:text-[#2C38FF] transition"
    >
      Watch Now
    </button>
  </div>
</div>

{/* Why Choose Us Section */}
<div className="w-full max-w-[1200px] flex flex-col lg:flex-row gap-6 lg:gap-10 mx-auto mt-20 px-4 sm:px-6 lg:px-10">
  {/* Left side: text + items */}
  <div className="flex-1">
    <p className="text-[#1F2584] font-bold text-lg">WHY CHOOSE US?</p>
    <p className="text-2xl sm:text-3xl font-semibold mt-2">Help you achieve more</p>
    <p className="mt-2 text-gray-700 text-sm sm:text-base">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis ea in voluptatum aliquid consequatur, iusto aliquam minus officiis voluptate. Odit quibusdam 
      vero mollitia aliquam. Ipsa laudantium sunt praesentium harum accusamus.
    </p>

    {/* Items */}
    {[smallIMG1, smallIMG2, smallIMG3].map((img, index) => {
      const itemData = [
        { title: "List the board", bg: "#F0C1D3" },
        { title: "Multiple teams", bg: "#C1E7E6" },
        { title: "No page load", bg: "#E5BFE6" },
      ][index];

      return (
        <div key={index} className="flex flex-col sm:flex-row gap-4 mt-6 items-start">
          <img
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-tr-[20px] rounded-bl-[10px] object-cover flex-shrink-0"
            style={{ backgroundColor: itemData.bg }}
            src={img}
            alt={`Item ${index + 1}`}
          />
          <div className="flex-1">
            <p className="font-[700] text-lg sm:text-xl">{itemData.title}</p>
            <p className="mt-2 text-gray-700 text-sm sm:text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia ex veniam eos facilis numquam qui vero libero adipisci. Temporibus
              suscipit autem quos non totam maiores odio reiciendis harum reprehenderit atque!
            </p>
          </div>
        </div>
      );
    })}
  </div>

  {/* Right side: screenshot */}
  <div className="flex justify-center lg:justify-end mt-6 lg:mt-0">
    <img className="w-full max-w-md lg:max-w-full h-auto" src={Screenshot2} alt="Screenshot" />
  </div>
</div>

{/* Stats Section */}
<div className="w-full mt-20 mb-20 px-4 sm:px-6 lg:px-10">
  <ul className="flex flex-col sm:flex-row justify-center items-center sm:gap-12 lg:gap-20 text-center">
    <li className="text-4xl sm:text-5xl text-[#2C38FF] font-[600] mb-6 sm:mb-0">
      2M
      <p className="text-[16px] sm:text-[18px] font-[600] text-black mt-2">Total Downloads</p>
    </li>
    <li className="text-4xl sm:text-5xl text-[#2C38FF] font-[600] mb-6 sm:mb-0">
      30K+
      <p className="text-[16px] sm:text-[18px] font-[600] text-black mt-2">Positive Reviews</p>
    </li>
    <li className="text-4xl sm:text-5xl text-[#2C38FF] font-[600]">
      13K+
      <p className="text-[16px] sm:text-[18px] font-[600] text-black mt-2">Happy Users</p>
    </li>
  </ul>
</div>

{/* Pricing Plans Section */}
<div className="px-4 sm:px-6 lg:px-10 mt-20">
  <p className="text-[#203455] text-3xl sm:text-5xl font-[700] text-center">Best Pricing Plan</p>
  <p className="text-center mt-6 sm:mt-11 max-w-xl sm:max-w-2xl mx-auto text-sm sm:text-base">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, consequatur, est repellat officiis, distinctio mollitia laborum laudantium eaque debitis porro corrupti quam consectetur 
    repellendus aspernatur nisi accusamus iste labore veritatis.
  </p>

  {/* Pricing Cards */}
  <div className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-10 mt-12 mb-12">
    {[
      { title: "Trail", price: "Free", description: "Unlimited pages <br />All team members <br />Unlimited leads <br />Unlimited page views <br />Export in HTML/CSS" },
      { title: "Business", price: "$30", description: "Unlimited pages <br />All team members <br />Unlimited leads <br />Unlimited page views <br />Export in HTML/CSS" },
      { title: "Professional", price: "$50", description: "Unlimited pages <br />All team members <br />Unlimited leads <br />Unlimited page views <br />Export in HTML/CSS" },
    ].map((plan, index) => (
      <div key={index} className="border bg-gray-300 rounded-tl-[50px] rounded-br-[50px] w-full sm:w-64 p-4">
        <p className="bg-[#2C38FF] text-center text-white rounded-tl-[100px] rounded-br-[100px] py-2">
          {plan.title} <br />
          <span className="text-2xl font-[700]">{plan.price}</span>/month
        </p>
        <p className="mt-3 mb-3 text-center leading-relaxed text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: plan.description }} />
        <button className="py-2 px-4 block mx-auto rounded-tr-[20px] rounded-bl-[20px] bg-[#2C38FF] text-white hover:bg-white hover:text-[#2C38FF] mt-4 mb-4">
          Get Started
        </button>
      </div>
    ))}
  </div>

  {/* Free Trial Banner */}
  <div className="text-center px-4">
    <p className="bg-[#2C38FF] rounded-tl-[50px] rounded-br-[50px] text-white text-lg sm:text-2xl font-semibold mb-10 mx-auto py-6 px-6 max-w-full sm:max-w-4xl">
      7 Days Free Trial for 1000 Users  
      <span className="text-[#2C38FF] text-sm sm:text-base py-2 px-2 bg-white hover:bg-[#2C38FF] hover:text-white ml-4 inline-block">Try this Free for 7Days</span>
    </p>
  </div>

  {/* User Trust Section */}
  <p className="mx-auto text-center font-[700] text-2xl sm:text-4xl text-[#203455] mb-10">40K users around the world <br /> love us with great trust</p>

  {/* Testimonial Section */}
  <img className="mx-auto mt-10" src={Rectangle1} alt="" />
  <div className="flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-10 mt-10 mb-20 px-4">
    <img src={Rectangle2} alt="" className="w-full max-w-xs lg:max-w-[200px]" />
    <p className="text-center lg:text-left max-w-md">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam repellat sed dolorem, laboriosam dolore consequuntur reiciendis sint, magni ipsam id amet
      modi quisquam corrupti, nemo sunt? Tempore reiciendis consequuntur numquam. <br /><br />
      <span className="text-[#2C38FF] font-[600]">Mona Stack</span>, app user
    </p>
    <img src={Rectangle3} alt="" className="w-full max-w-xs lg:max-w-[200px]" />
  </div>

  {/* Logos Section */}
  <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-24 mt-5 mb-20 px-4">
    <img src={Rectangle4} alt="" className="w-full max-w-xs sm:max-w-[200px]" />
    <img src={Rectangle5} alt="" className="w-full max-w-xs sm:max-w-[200px]" />
  </div>
</div>
{/* Latest News Section */}
<div className="px-4 sm:px-6 lg:px-10 mt-20">
  <p className="text-[#2C38FF] text-xl sm:text-2xl font-[600] text-center">Latest News</p>
  <p className="text-[#203455] mt-4 sm:mt-8 text-3xl sm:text-5xl font-[700] text-center">
    Take a Look at What's Going On
  </p>

  {/* News Cards */}
  <div className="flex flex-col md:flex-row flex-wrap justify-center gap-6 md:gap-10 mt-10 mb-20">
    {[workIMG1, workIMG2, workIMG3].map((img, index) => (
      <div key={index} className="border rounded-lg shadow-lg w-full sm:w-80">
        <img className="w-full h-48 object-cover rounded-t-lg" src={img} alt={`News ${index + 1}`} />
        <p className="text-lg sm:text-2xl font-[700] text-center py-4 px-2">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    ))}
  </div>

  {/* FAQ Section */}
  <div className="flex flex-col lg:flex-row justify-center items-start gap-10 mt-10 mb-20">
    {/* Left Side: FAQ */}
    <div className="flex-1 max-w-xl">
      <p className="text-[#2C38FF] text-xl sm:text-2xl font-[500]">Latest News</p>
      <p className="text-2xl sm:text-4xl text-[#203455] font-[700] mt-5">Frequently Asked Questions</p>

      {[
        "What is DAAS?",
        "How to Purchase?",
        "Can I use for Free?",
        "How to get Refund?"
      ].map((question, index) => (
        <details key={index} className="group text-[#203455] text-lg sm:text-2xl font-[500] mt-6 border-b pb-3">
          <summary className="flex justify-between items-center cursor-pointer select-none">
            <span>{question}</span>
            <svg
              className="w-5 h-5 transform transition-transform duration-300 group-open:rotate-180"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <p className="text-gray-700 mt-2 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, deleniti.
            Ea, similique doloremque. Aspernatur quaerat tempore consequatur quidem laborum modi.
          </p>
        </details>
      ))}
    </div>

    {/* Right Side: Image */}
    <div className="flex-1 flex justify-center lg:justify-end mt-10 lg:mt-0">
      <img src={Question} alt="FAQ Illustration" className="w-full max-w-md" />
    </div>
  </div>
</div>

    </>
  );
};

export default Others;
