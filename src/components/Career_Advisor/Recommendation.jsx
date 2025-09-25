import React, { useState } from "react";
import FeedbackBox from "./FeedbackBox";

export default function Recommendation({ recommendations = [], onBackToQuiz, onRefine, onConfirm, loading }) {
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <section className="card">
      <button className="back" onClick={onBackToQuiz}>← Back to Quiz</button>
      <h2>Career Recommendations</h2>
      <div className="cards">
        {recommendations.map((r, i) => (
          <div key={i} className="career-card">
            <h3>{r.career}</h3>
            <div className="meta">
              <span className="fit">Fit: {r.fit_score}</span>
            </div>
            <ul>
              {(r.why_it_fits || []).map((w, j) => <li key={j}>{w}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="feedback-row">
        <p>Are you satisfied with these recommendations?</p>
        <div className="feedback-buttons">
          <button className="btn-primary" onClick={onConfirm}>
            Yes — I'm satisfied
          </button>
          <button className="btn-secondary" onClick={() => setShowFeedback(s => !s)}>
            No — refine
          </button>
        </div>
      </div>

      {showFeedback && (
        <FeedbackBox onSubmit={(text) => {
          onRefine(text);
          setShowFeedback(false);
        }} loading={loading} />
      )}
    </section>
  );
}