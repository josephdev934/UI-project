const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Designer",
      text: "This platform completely transformed how I build tools — fast, smooth, and fun!",
    },
    {
      name: "Michael Lee",
      role: "Developer",
      text: "Super intuitive and powerful. I launched my tool in a day!",
    },
    {
      name: "Chika Obi",
      role: "Startup Founder",
      text: "It’s like having a whole dev team in your pocket. I love it.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50" id="testimonials">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-[#203455] mb-12">What Our Users Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition"
            >
              <p className="italic text-gray-600 mb-4">“{t.text}”</p>
              <h3 className="font-semibold text-[#2C38FF]">{t.name}</h3>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
