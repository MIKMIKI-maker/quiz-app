import React from 'react';
import '../App.css';

function Question({ index, question, handleChange }) {
  return (
    <div className="question-card">
      <h3 className="question-title">
        {index + 1}. {question.text}
      </h3>

      <div className="options">
        {question.options.map((opt, i) => (
          <label key={i} className="option-label">
            <input
              type="radio"
              name={`question-${index}`}
              value={opt.value}
              onChange={() => handleChange(index, opt.value)}
            />
            <span className="custom-radio"></span>
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
}

export default Question;