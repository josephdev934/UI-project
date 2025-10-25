import { useRef, useState } from "react";
import VideoThumbnail1 from "./assets/video-thumbnail1.png";
import VideoThumbnail2 from "./assets/video-thumbnail2.png";
import VideoFile from "./assets/sample.mp4"; // replace with your actual video

const VideoSection = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playVideo = () => {
    setIsPlaying(true);
    videoRef.current?.play();
  };

  const closeVideo = () => {
    setIsPlaying(false);
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  return (
    <div className="flex flex-col items-center gap-20 mt-20 px-4">
      {/* 1️⃣ How it works */}
      <div className="flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold mb-4">How it Works?</h2>
          <p className="text-gray-700 mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit...
          </p>
          <button
            onClick={playVideo}
            className="bg-[#2C38FF] text-white px-5 py-2 rounded-tr-[20px] rounded-bl-[20px] shadow hover:bg-white hover:text-[#2C38FF]"
          >
            Watch Now
          </button>
        </div>

        <div className="relative md:w-1/2 cursor-pointer" onClick={playVideo}>
          <img src={VideoThumbnail1} alt="video" className="rounded-3xl shadow-lg" />
          <div className="absolute inset-0 flex justify-center items-center">
            <div className="bg-white bg-opacity-70 rounded-full p-3">
              ▶
            </div>
          </div>
        </div>
      </div>

      {/* 2️⃣ Help you achieve more */}
      <div className="flex flex-col-reverse md:flex-row items-center gap-10 max-w-6xl mx-auto">
        <div className="relative md:w-1/2 cursor-pointer" onClick={playVideo}>
          <img src={VideoThumbnail2} alt="video" className="rounded-3xl shadow-lg" />
          <div className="absolute inset-0 flex justify-center items-center">
            <div className="bg-white bg-opacity-70 rounded-full p-3">
              ▶
            </div>
          </div>
        </div>

        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold mb-4">Help you achieve more</h2>
          <p className="text-gray-700 mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit...
          </p>
          <button
            onClick={playVideo}
            className="bg-[#2C38FF] text-white px-5 py-2 rounded-tr-[20px] rounded-bl-[20px] shadow hover:bg-white hover:text-[#2C38FF]"
          >
            Watch Now
          </button>
        </div>
      </div>

      {/* Modal */}
      {isPlaying && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
          <div className="relative w-[90%] max-w-3xl">
            <button onClick={closeVideo} className="absolute top-3 right-4 text-white text-3xl">
              &times;
            </button>
            <video ref={videoRef} src={VideoFile} controls autoPlay className="w-full rounded-lg" />
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoSection;
