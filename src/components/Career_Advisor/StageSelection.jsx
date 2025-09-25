import React from "react";

export default function StageSelection({ onSelect, loading }) {
  return (
    <section className="card">
      <h2>Where are you in your education journey?</h2>
      <div className="options">
        <button onClick={() => onSelect("graduate")} disabled={loading}>
          Graduate (Bachelor's)
          <small>B.Tech, B.Sc, B.Com, etc.</small>
        </button>
        <button onClick={() => onSelect("postgraduate")} disabled={loading}>
          Postgraduate (Master's)
          <small>M.Tech, MBA, M.Sc, etc.</small>
        </button>
        <button onClick={() => onSelect("other")} disabled={loading}>
          Other
          <small>Diplomas, Certifications, Ph.D</small>
        </button>
      </div>
    </section>
  );
}