
import React, { useState } from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";

const faqs = [
  {
    question: "What is the duration of the Summer Internship?",
    answer: "The Summer Internship will last for about 6 weeks.",
  },
  {
    question: "Is this internship paid or unpaid?",
    answer:
      "This is an unpaid internship. It is designed to provide hands-on experience and skill enhancement for students.",
  },
  {
    question: "Will we receive a certificate for the internship?",
    answer:
      "Yes, all interns who complete the internship successfully will receive a certificate of completion from InternWare.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring your ticket, valid ID, and anything you need for a comfortable day outdoors like sunscreen, a hat, and water bottle.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    
    <div className="bg-[#f2ebd5] min-h-screen flex flex-col items-center py-12 overflow-hidden pb-[10vh]">
      {/* Heading */}
      <div className="flex flex-col justify-center items-center mb-12">
        <h2 className="text-4xl font-extrabold text-black mb-4">
          Frequently Asked
        </h2>
        <div className="inline-block transform rotate-[-2deg] relative">
          <span className="bg-orange-500 text-white px-6 py-2 text-3xl font-bold rounded shadow-md">
            Questions
          </span>
        </div>
      </div>

      {/* Layout: Image left, FAQ right */}
      <div className="flex flex-col lg:flex-row mt-9 items-start justify-center gap-12 px-8">
        {/* Left Side - Image (slide in from left) */}
        <motion.div
          className="flex-1 flex justify-center relative"
           initial={{ opacity: 0, x: -100 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  viewport={{ once: true, amount: 0.2 }}
        >
          <img
            src="../assets/grp.jpg"
            className="h-[65vh] rounded-[36px] object-cover clip-zigzag "
            alt="FAQ"
          />
          <img
    src="/src/assets/qnaimg.png"
    alt="QnA Icon"
    className="absolute bottom-15 right-40 h-[30vh] w-[15vw] translate-x-1/2 translate-y-1/2 w-32"
  />
        </motion.div>

        {/* Right Side - FAQ */}
        <div className="flex-1 w-full max-w-2xl space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ x: 200, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: index * 0.2, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
              className="relative border border-black rounded-md shadow-md overflow-hidden"
            >
              {/* Folder tab */}
              <div className="relative bg-orange-400 border-b border-black ">
                <div
                  className="h-6 w-32 bg-orange-400 border border-black border-b-0 rounded-t-md"
                  style={{
                    clipPath: "polygon(0 100%, 0 0, 100% 0, 95% 100%)",
                  }}
                ></div>
              </div>

              {/* Answer Content */}
              <div
                className={`transition-all h-[20vh] duration-500 ease-in-out ${
                  openIndex === index
                    ? "max-h-[90vh] opacity-100"
                    : "max-h-0 opacity-0"
                } overflow-hidden flex justify-center bg-orange-400`}
              >
                <div
                  className={`bg-white rounded-md shadow-md w-[90%] pt-2 transform transition-transform duration-500 ${
                    openIndex === index ? "-rotate-2" : "rotate-0"
                  }`}
                >
                  <div className="p-6 ">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>

              {/* Question Header */}
              <button
                className="w-full flex cursor-pointer justify-between items-center bg-orange-400 px-6 py-4 text-left font-semibold text-lg border-t border-black"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span className="text-2xl font-bold">
                  {openIndex === index ? "×" : "+"}
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      </div>

  );
};

export default Faq;
