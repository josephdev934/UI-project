const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "$9/mo",
      features: ["1 project", "Email support", "Basic analytics"],
    },
    {
      name: "Pro",
      price: "$29/mo",
      features: ["10 projects", "Priority support", "Advanced analytics"],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "$99/mo",
      features: ["Unlimited projects", "24/7 support", "Custom solutions"],
    },
  ];

  return (
    <section className="py-20 bg-white" id="pricing">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-[#203455] mb-12">Pricing Plans</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`p-8 rounded-2xl border transition shadow-sm hover:shadow-lg ${
                plan.highlighted ? "bg-[#2C38FF] text-white" : "bg-gray-50"
              }`}
            >
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-4xl font-bold mb-6">{plan.price}</p>
              <ul className="mb-6 space-y-3">
                {plan.features.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}
              </ul>
              <button
                className={`py-2 px-6 rounded-lg font-semibold ${
                  plan.highlighted
                    ? "bg-white text-[#2C38FF]"
                    : "bg-[#2C38FF] text-white"
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
