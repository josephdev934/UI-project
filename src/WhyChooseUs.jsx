import { CheckCircle } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    { title: "Fast & Reliable", text: "Our tools are optimized for speed and stability." },
    { title: "Easy to Use", text: "Designed for simplicity — no steep learning curve." },
    { title: "Secure", text: "Your data is encrypted and always protected." },
  ];

  return (
    <section className="py-20 bg-gray-50" id="why-choose-us">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-[#203455] mb-12">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition">
              <CheckCircle className="mx-auto text-[#2C38FF] w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
