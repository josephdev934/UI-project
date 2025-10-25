
import Header from "./Header.jsx";
import Hero from "./Hero.jsx";
import Others from "./others.jsx";
import Footer from "./Footter.jsx";


function App() {
  return (
    <div className="">
    <div className=" relative bg-white overflow-hidden">
      {/* Blue curved background */}
      <div className="hero-bg-shape"></div>

      {/* All content on top */}
      <div className="relative z-10">
        <Header />
        <Hero />
      </div>
    </div>
    <Others />
    <Footer />
    </div>
  );
}

export default App;
