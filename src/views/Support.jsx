import { useState } from "react";
import Arrowd from "../assets/Arrowd.png";
import ArrowUp from "../assets/Arrowup.png";
import ForMoreEnquires from "../components/ForMoreEnquiresModal";

const Support = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const faqs = [
    {
      question: "What is the Workverse?",
      answer:
        "Workverse is a gamified platform where you play the leader of a company to master essential soft skills for workplace success.",
    },
    {
      question: "Who is Workverse for?",
      answer:
        "Workverse is for anyone looking to accelerate their career growth, stand out to recruiters, and develop essential soft and behavioral skills needed in the modern workplace.",
    },
    {
      question: "How does the learning process work in Workverse?",
      answer:
        "You start as a team leader and work your way up by making decisions, solving problems, and handling real-world workplace scenarios while interacting with different personality types.",
    },
    {
      question: "What kind of workplace scenarios will I experience?",
      answer:
        "Workverse provides over 100+ workplace situations, including leadership challenges, negotiations, teamwork, conflict resolution, and decision-making.",
    },
    {
      question: "What is Neuroda?",
      answer:
        "Neuroda is an AI-powered soft skills coach that guides you through workplace challenges, teaching problem-solving techniques, mental models, and workplace hacks.",
    },
    {
      question: "Can I play Workverse at my own pace?",
      answer:
        "Yes, Workverse is designed to be flexible, allowing you to play and learn at your own time and convenience.",
    },
    {
      question: "What are Kamai Tokens, and how do they work?",
      answer:
        "Kamai Tokens are earned based on your performance in Workverse. You can use them to unlock new challenges and experiences within the platform.",
    },
    {
      question: "How does Workverse prepare me for AI-driven workplaces?",
      answer:
        "You learn skills that AI cannot replace, such as leadership, strategic thinking, and emotional intelligence.",
    },
    {
      question: "Do I need prior work experience to use Workverse?",
      answer:
        "No, Workverse is designed for both fresh graduates and working professionals.",
    },
    {
      question: "How do I get started with Workverse?",
      answer:
        "Simply sign up, start playing, and begin your journey from your first job to your first promotion!",
    },
  ];

  return (
    <div className="w-full flex flex-col gradient overflow-x-hidden h-full justify-start items-center p-8 ">
      <h2 className="text-2xl font-bold mb-4">Support & FAQ</h2>
      <div className="w-full max-w-xl">
        {faqs.map((faq, index) => (
          <div key={index} className="mb-4 border-b border-gray-300 pb-2">
            <button
              className="w-full flex justify-between items-center text-left py-3 px-4 hover:bg-gray-100 focus:outline-none focus:ring hover:text-black"
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>
              <img
                src={openIndex === index ? ArrowUp : Arrowd}
                alt="Arrow Icon"
                className="w-5 h-5 transition-transform duration-500 ease-in-out"
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index
                  ? "max-h-40 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              {openIndex === index && (
                <div className="p-4 border-t">{faq.answer}</div>
              )}
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={openModal}
        className="bg-blue-500 text-white font-bold py-2 px-4 rounded mt-4"
      >
        For More Queries
      </button>
      <ForMoreEnquires
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        setIsModalOpen={setIsModalOpen}
      />
    </div>
  );
};

export default Support;
