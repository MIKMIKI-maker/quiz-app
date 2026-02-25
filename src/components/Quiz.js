import React, { useState, useEffect } from 'react';
import '../App.css';

const questionsData = [
  { text: "What does HTML stand for?", options: [{label:"Hyperlinks and Text Markup Language", value:"a"}, {label:"Hyper Text Markup Language", value:"b"}, {label:"Home Tool Markup Language", value:"c"}], answer: "b" },
  { text: "Which language is used for styling web pages?", options: [{label:"HTML", value:"a"}, {label:"CSS", value:"b"}, {label:"Python", value:"c"}], answer: "b" },
  { text: "Which is a JavaScript framework?", options: [{label:"Django", value:"a"}, {label:"Laravel", value:"b"}, {label:"React", value:"c"}], answer: "c" },
  { text: "What is the correct syntax to create a React component?", options: [{label:"function MyComponent() {}", value:"a"}, {label:"component MyComponent {}", value:"b"}, {label:"new Component()", value:"c"}], answer:"a" },
  { text: "Which HTML tag is used to include JavaScript?", options: [{label:"<script>", value:"a"}, {label:"<js>", value:"b"}, {label:"<javascript>", value:"c"}], answer:"a" },
  { text: "Which company developed React?", options: [{label:"Google", value:"a"}, {label:"Facebook", value:"b"}, {label:"Microsoft", value:"c"}], answer:"b" },
  { text: "What symbol is used for comments in JavaScript?", options: [{label:"//", value:"a"}, {label:"/* */", value:"b"}, {label:"<!-- -->", value:"c"}], answer:"a" },
  { text: "Which method is used to update state in React?", options: [{label:"this.setState()", value:"a"}, {label:"updateState()", value:"b"}, {label:"changeState()", value:"c"}], answer:"a" }
];

// Shuffle questions
const questions = questionsData.sort(() => Math.random() - 0.5);

function Quiz() {
  const [step, setStep] = useState(0); // 0=welcome,1=info,2=quiz
  const [answers, setAnswers] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5 * 60); // 5 min countdown
  const [darkMode, setDarkMode] = useState(false);

  const questionsPerPage = 3;
  const totalPages = Math.ceil(questions.length / questionsPerPage);

  const handleChange = (qIndex, value) => {
    setAnswers({ ...answers, [qIndex]: value });
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });
    localStorage.setItem('score', score);
    alert(`Quiz submitted! Your score: ${score}/${questions.length}`);
    setStep(0); // Reset
    setAnswers({});
    setCurrentPage(0);
    setTimeLeft(5*60);
  };

  // Timer
  useEffect(() => {
    if (step !== 2) return;
    if (timeLeft <= 0) {
      alert("Time's up! Submitting quiz...");
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, step]);

  const formatTime = sec => `${Math.floor(sec/60).toString().padStart(2,'0')}:${(sec%60).toString().padStart(2,'0')}`;

  const start = currentPage * questionsPerPage;
  const end = start + questionsPerPage;
  const pageQuestions = questions.slice(start, end);

  // Card dynamic class based on darkMode
  const cardClass = (base) => `${base} ${darkMode ? 'dark-mode' : ''}`;

  return (
    <div className={`app-wrapper ${darkMode ? 'dark-mode' : ''}`}>
      <div className="main-container">

        {/* DARK MODE TOGGLE */}
        <div style={{textAlign: 'right', marginBottom: '10px'}}>
          <button className="dark-btn" onClick={() => setDarkMode(prev => !prev)}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        {/* WELCOME CARD */}
        {step === 0 && (
          <div className={cardClass('card welcome-card')}>
            <h1 className="logo">Quizard</h1>
            <p className="subtitle">
              1,000+ quizzes to challenge you and your friends on all topics!
            </p>
            <button className="start-btn" onClick={() => setStep(1)}>Start playing</button>
          </div>
        )}

        {/* INFO CARD */}
        {step === 1 && (
          <div className={cardClass('card info-card')}>
            <h3 className="quiz-week">Quiz of the week</h3>
            <div className="info-box">
              <h2>Design tools</h2>
              <p>Become the best and fastest player worldwide and win $50!</p>
              <div className="info-buttons">
                <button className="outline-btn" onClick={() => setStep(2)}>Play solo</button>
                <button className="dark-btn" onClick={() => alert('Feature coming soon!')}>Challenge friends</button>
              </div>
            </div>
          </div>
        )}

        {/* QUIZ CARD */}
        {step === 2 && (
          <div className={cardClass('card quiz-card')}>
            <div className="timer">⏳ {formatTime(timeLeft)}</div>

            <div className="question-wrapper">
              {pageQuestions.map((q, qIndex) => (
                <div key={qIndex}>
                  <h2 className="question-text">{q.text}</h2>
                  <div className="options">
                    {q.options.map((opt, i) => (
                      <button
                        key={i}
                        className={`option-btn ${answers[start + qIndex] === opt.value ? "selected" : ""} ${darkMode ? 'dark-mode-btn' : ''}`}
                        onClick={() => handleChange(start + qIndex, opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pagination">
              {currentPage > 0 && <button className="outline-btn" onClick={() => setCurrentPage(prev => prev - 1)}>Prev</button>}
              {currentPage < totalPages - 1 
                ? <button className="start-btn" onClick={() => setCurrentPage(prev => prev + 1)}>Next</button>
                : <button className="dark-btn" onClick={handleSubmit}>Submit</button>
              }
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Quiz;