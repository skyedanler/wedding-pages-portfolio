import "./FAQ.css";
import AccordionItem from "../components/AccordionItem";

function FAQ() {
  const faqData = [
    {
      id: 1,
      question: "Is there parking at the venue?",
      answer:
        "Yes! There is free lawn parking which will be managed by an attendant with the venue on the day of so there is no confusion.",
    },
    {
      id: 2,
      question: "Are kids welcome?",
      answer: "As much as we love kids, this will be an adult-only wedding.",
    },
    {
      id: 3,
      question: "Is the wedding indoors or outdoors?",
      answer:
        "The ceremony will be outdoors (cross your fingers) and the reception shall be indoors. They are both at the same venue so there will be no needed travel in between.",
    },
    {
      id: 4,
      question: "What is the dress code?",
      answer:
        "Cocktail attire! Augusts in Maine are usually full of sunny 80/90 degree days.",
    },
    {
      id: 5,
      question: "Can I update my meal choice after RSVPing?",
      answer:
        "As long as you let us know before the RSVP deadline passes, yes. Meals will be locked in with caterers after that point.",
    },
    {
      id: 6,
      question: "Will you be accepting gifts?",
      answer:
        "In lieu of a registry, we'd appreciate any contribution to our future adventure(s). If there is something else you have in mind however, we warmly accept anything you'd like to give.",
    },
    {
      id: 7,
      question: "What if I have dietary restrictions?",
      answer:
        "When you submit your RSVP, be sure to let us know of any dietary restrictions and we'll do our best to accommodate them!",
    },
  ];
  return (
    <div className="faq-accordion">
      {faqData.map((faq) => (
        <AccordionItem
          key={faq.id}
          id={faq.id}
          question={faq.question}
          answer={faq.answer}
        />
      ))}
    </div>
  );
}

export default FAQ;
