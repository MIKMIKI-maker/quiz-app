import React from 'react';

function Result({ score, setScore }) {
  const color = score === 3 ? "green" : "orange";

  return (
    <div className="text-center">
      <h2 style={{ color }}>{`Your Score: ${score}/3`}</h2>
      <button className="btn btn-secondary mt-3" onClick={() => setScore(null)}>
        Retry
      </button>
    </div>
  );
}

export default Result;