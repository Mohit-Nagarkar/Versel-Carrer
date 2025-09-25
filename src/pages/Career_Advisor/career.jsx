import React, { useState } from "react";
import StageSelection from "./components/Career_Advisor/StageSelection";
import DegreeSelection from "./components/Career_Advisor/DegreeSelection";
import QuizPage from "./components/Career_Advisor/QuizPage";
import Recommendation from "./components/Career_Advisor/Recommendation";
import { callGemini } from "./api/gemini";
import './pages/Career_Advisor/career.css';

export default function App() {
  const [stage, setStage] = useState(null);
  const [degreeOptions, setDegreeOptions] = useState([]);
  const [degree, setDegree] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [recommendations, setRecommendations] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Predefined degree options to ensure differentiation
  const predefinedDegreeOptions = {
    graduate: [
      "B.Tech (Computer Science)", "B.Tech (Mechanical)", "B.Tech (Civil)", 
      "B.Sc (Physics)", "B.Sc (Chemistry)", "B.Sc (Mathematics)",
      "B.Com", "BBA", "B.A (Economics)", "B.A (Psychology)",
      "MBBS", "BDS", "B.Pharm", "B.Arch", "B.Des", "BFA",
      "BHM (Hotel Management)", "LLB", "B.Ed", "BAMS"
    ]
    postgraduate: [
      "M.Tech (Computer Science)", "M.Tech (Data Science)", "M.Tech (Mechanical)",
      "MBA (Finance)", "MBA (Marketing)", "MBA (Human Resources)",
      "M.Sc (Physics)", "M.Sc (Chemistry)", "M.Sc (Mathematics)",
      "MA (Economics)", "MA (Psychology)", "MA (English)",
      "M.Com", "PGDM", "MD", "MS", "M.Pharm", "M.Arch",
      "M.Des", "LLM", "M.Ed", "MPH (Public Health)"
    ],
    other: [
      "Ph.D", "Diploma in Engineering", "Diploma in Management",
      "PG Diploma", "Professional Certification", "Vocational Training",
      "Advanced Diploma", "Short-term Courses", "Skill Development Programs"
      "Certificate in Digital Marketing", "Diploma in Graphic Design",
      "Certified Financial Analyst", "Project Management Certification"
    ]
  };

  const clearError = () => setError(null);

  async function handleStageSelected(userStage) {
    setStage(userStage);
    setDegree(null);
    setQuiz(null);
    setRecommendations(null);
    setLoading(true);
    clearError();
    
    // Use predefined options instead of API call for degrees
    setTimeout(() => {
      setDegreeOptions(predefinedDegreeOptions[userStage] || []);
      setLoading(false);
    }, 500);
  }

  async function handleDegreeSelected(selectedDegree) {
    setDegree(selectedDegree);
    setQuiz(null);
    setRecommendations(null);
    setAnswers({});
    setLoading(true);
    clearError();
    
    try {
      const prompt = `You are an AI Quiz Generator for career guidance.
The user selected degree: ${selectedDegree}.
Generate 5 multiple-choice questions to assess aptitudes and preferences.
Return JSON only with this exact format:
{
  "quiz": [
    { "id": 1, "question": "Question text", "options": ["Option1", "Option2", "Option3"] }
  ]
}`;

      const response = await callGemini(prompt);
      setQuiz(response);
    } catch (err) {
      setError("Failed to get quiz: " + err.message);
      setQuiz(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitQuiz(userAnswers) {
    setAnswers(userAnswers);
    setLoading(true);
    clearError();
    
    try {
      const answersStr = JSON.stringify(userAnswers);
      const prompt = `You are an AI Career Advisor for Indian students.
User selected degree: ${degree}.
Quiz answers: ${answersStr}.
Provide 2 career recommendations in this exact JSON format:
{
  "recommendations": [
    { 
      "career": "Career Name", 
      "fit_score": "85%", 
      "why_it_fits": ["Reason1", "Reason2", "Reason3"] 
    }
  ]
}`;

      const response = await callGemini(prompt);
      setRecommendations(response);
      setHistory(h => [...h, { stage, degree, answers: userAnswers, recommendations: response }]);
    } catch (err) {
      setError("Failed to get recommendations: " + err.message);
      setRecommendations(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleRefine(feedbackText) {
    setLoading(true);
    clearError();
    
    try {
      const prompt = `User was not satisfied with previous recommendations.
Degree: ${degree}
Previous recommendations: ${JSON.stringify(recommendations)}
User feedback: ${feedbackText}

Based on feedback, either provide alternative careers or refined quiz questions.
Return JSON with either "alternative_careers" or "refined_quiz" in this format:
{ 
  "refined_quiz": [{ "id": 1, "question": "...", "options": ["..."] }] 
  OR 
  "alternative_careers": [{ "career": "...", "fit_score": "...", "why_it_fits": ["..."] }]
}`;

      const response = await callGemini(prompt);
      
      if (response.refined_quiz) {
        setQuiz({ quiz: response.refined_quiz });
        setRecommendations(null);
      } else if (response.alternative_careers) {
        setRecommendations({ recommendations: response.alternative_careers });
      }
      
      setHistory(h => [...h, { feedback: feedbackText, refinement: response }]);
    } catch (err) {
      setError("Failed to refine: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="disagen-container">
      <header className="header">
        <h1>DishaGen+ — AI Career Advisor</h1>
        <p>Discover your ideal career path with personalized guidance</p>
      </header>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={clearError} className="dismiss-btn">Dismiss</button>
        </div>
      )}

      <main>
        {!stage && (
          <StageSelection onSelect={handleStageSelected} loading={loading} />
        )}

        {stage && !degree && (
          <DegreeSelection
            stage={stage}
            degreeOptions={degreeOptions}
            onSelect={handleDegreeSelected}
            onBack={() => {
              setStage(null);
              clearError();
            }}
            loading={loading}
          />
        )}

        {degree && quiz && !recommendations && (
          <QuizPage
            quiz={quiz}
            onSubmit={handleSubmitQuiz}
            onBack={() => {
              setDegree(null);
              clearError();
            }}
            loading={loading}
          />
        )}

        {recommendations && (
          <Recommendation
            recommendations={recommendations.recommendations || recommendations}
            onBackToQuiz={() => {
              setRecommendations(null);
              clearError();
            }}
            onRefine={handleRefine}
            onConfirm={() => {
              alert("Recommendation locked. You can now go to Roadmap module.");
            }}
            loading={loading}
          />
        )}
      </main>

      <footer>
        <small>All AI generation powered by Gemini via the configured endpoint.</small>
      </footer>

      {loading && (
        <div className="loading-overlay">
          <div className="loading-content">
            <div className="spinner"></div>
            <p>Generating content with AI...</p>
            <p className="loading-subtext">This may take a few moments</p>
          </div>
        </div>
      )}
    </div>
  );
}