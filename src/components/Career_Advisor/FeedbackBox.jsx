import React, { useState } from "react";

export default function FeedbackBox({ onSubmit, loading }) {
  const [text, setText] = useState("");

  return (
    <div className="feedback-box">
      <p>Please tell us what you didn't like or want to change:</p>
      <textarea 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="e.g., Too technical, I'd prefer creative or management roles" 
      />
      <div className="actions">
        <button 
          className="btn-primary" 
          onClick={() => onSubmit(text)} 
          disabled={loading || !text.trim()}
        >
          {loading ? 'Processing...' : 'Send Feedback & Refine'}
        </button>
      </div>
    </div>
  );
}