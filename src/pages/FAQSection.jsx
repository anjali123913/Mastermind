import { useState } from "react";

const faqs = [
  {
    question: "What training will I receive?",
    answer:
      "Your content goes here. Edit or remove this text inline or in the module Content settings. You can also style every aspect of this content in the module Design settings and even apply custom CSS to this text in the module Advanced settings.",
  },
  {
    question: "What training will I receive?",
    answer:
      "You will receive hands-on training, mentorship, and ongoing support to help you succeed in your role.",
  },
  {
    question: "What training will I receive?",
    answer:
      "Our training covers sales techniques, market knowledge, and professional development.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="lg:min-w-5xl md:min-w-3xl sm:min-w-xl  w-full m mx-auto px-4 sm:px-6">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-center text-gray-800 mb-14">
          Frequently Asked <br /> Questions
        </h2>

        {/* FAQ List */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-sm bg-white"
            >
              {/* Question */}
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center px-6 py-5 text-left text-lg text-gray-700"
              >
                {faq.question}
                <span className="text-xl text-gray-400">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {/* Answer */}
              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-500 text-base leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default FAQSection;
