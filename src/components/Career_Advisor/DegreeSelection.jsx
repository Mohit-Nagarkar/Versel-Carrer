import React from "react";

export default function DegreeSelection({ stage, degreeOptions, onSelect, onBack, loading }) {
  return (
    <section className="card">
      <button className="back" onClick={onBack}>← Back</button>
      <h2>Which degree are you considering? ({stage})</h2>
      {loading && <p>Loading options...</p>}
      {!loading && degreeOptions && degreeOptions.length === 0 && (
        <p>No options found. Try another stage or type manually.</p>
      )}
      <div className="degree-list">
        {degreeOptions.map((d) => (
          <div key={d} className="degree-item">
            <button onClick={() => onSelect(d)}>{d}</button>
          </div>
        ))}
      </div>

      <div className="custom-degree">
        <label>
          Or type a custom degree:
          <input placeholder="e.g., M.Des" onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSelect(e.target.value);
            }
          }} />
        </label>
      </div>
    </section>
  );
}