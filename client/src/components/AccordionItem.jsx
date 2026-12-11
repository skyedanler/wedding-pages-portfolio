import { useState } from 'react';

export default function AccordionItem({ id, question, answer }) {
  const [showAnswer, setShowAnswer] = useState(false);

  const handleClick = () => {
    setShowAnswer(prev => !prev);
  }
  
  return (
    <div className="faq-item">
      <button className="item-question" onClick={handleClick}>
        <span className="question-text">{question}</span>
        <span className="arrows-container">
  {!showAnswer && <i className="fa-solid fa-book expand"></i>}
  {showAnswer && <i className="fa-solid fa-book-open close"></i>}
</span>
      </button>

      {showAnswer && (
      <div className="item-answer">
        <span className="answer-text">{answer}</span>
      </div>
      )}
    </div>
  );
}