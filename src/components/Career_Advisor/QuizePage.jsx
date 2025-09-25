import React, { useState } from "react";

export default function QuizPage({ quiz, onSubmit, onBack, loading }) {
  const [answers, setAnswers] = useState({});

  const handleSelect = (qid, value) => {
    setAnswers(a => ({ ...a, [qid]: value }));
  };

  const handleSubmit = () => {
    // basic validation - ensure all answered
    const missing = (quiz.quiz || []).filter(q => answers[q.id] == null);
    if (missing.length) {
      alert("Please answer all questions.");
      return;
    }
    onSubmit(answers);
  };

  return (
    <section className="card">
      <button className="back" onClick={onBack}>← Back</button>
      <h2>Quick Quiz</h2>
      <p>Answer these to help us suggest career domains.</p>

      <div className="quiz-list">
        {quiz.quiz.map((q) => (
          <div key={q.id} className="quiz-item">
            <p className="q-text">{q.question}</p>
            <div className="options">
              {q.options.map((opt, idx) => (
                <label key={idx} className="radio">
                  <input
                    type="radio"
                    name={`q-${q.id}`}  {/* Fixed template string syntax */}
                    checked={answers[q.id] === opt}
                    onChange={() => handleSelect(q.id, opt)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="actions">
        <button className="btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Processing...' : 'Submit Answers'}
        </button>
      </div>
    </section>
  );
}