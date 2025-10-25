import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    {
      q: "How do I start using the platform?",
      a: "Simply sign up, create your first project, and start building tools instantly.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes, you can cancel or change your plan anytime from your account dashboard.",
    },
    {
      q: "Is my data secure?",
      a: "Absolutely. We use industry-standard encryption and regular security audits.",
    },
  ];

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-[#203455] mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((item, i) => (
            <div key={i} className="border rounded-xl p-5 shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center text-left"
              >
                <span className="font-semibold text-lg">{item.q}</span>
                <ChevronDown
                  className={`transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && <p className="mt-3 text-gray-600">{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
