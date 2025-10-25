import img1 from "../../assets/Code.png";
import img2 from "../../assets/Workspace.png";
import img3 from "../../assets/Services.png";
import img4 from "../../assets/Broken-Computer.png";

const items = [
  { title: "Clean code", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit...", img: img1 },
  { title: "Workspace Setup", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit...", img: img2 },
  { title: "Services", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit...", img: img3 },
  { title: "Broken Computer", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit...", img: img4 },
];

const CardsSection = () => (
  <div className="flex flex-wrap justify-center gap-10 mt-20 px-4">
    {items.map((item, i) => (
      <div key={i} className="shadow-md border p-6 w-[250px] sm:w-[300px] md:w-[250px] flex flex-col items-start rounded-lg hover:shadow-xl transition">
        <img src={item.img} alt={item.title} className="mb-4 w-full h-[150px] object-contain" />
        <h3 className="font-bold text-xl mb-2">{item.title}</h3>
        <p className="text-gray-600 text-sm">{item.description}</p>
      </div>
    ))}
  </div>
);

export default CardsSection;
