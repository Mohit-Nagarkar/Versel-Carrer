const API_URL = import.meta.env.VITE_GEMINI_API_URL;
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

/**
 * Call Gemini Generative Language API directly with API key
 */
export async function callGemini(prompt, context = "") {
  if (!API_URL || !API_KEY) {
    throw new Error("VITE_GEMINI_API_URL or VITE_GEMINI_API_KEY not set in .env");
  }

  const url = ${API_URL}?key=${API_KEY};

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    }),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(API error ${res.status}: ${txt});
  }

  const data = await res.json();
  
  // Extract the model's text response
  const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  
  // Clean and extract JSON from the response
  return extractJsonFromResponse(responseText);
}

/**
 * Extracts JSON from Gemini's response text
 */
function extractJsonFromResponse(text) {
  try {
    // Try to parse directly first
    return JSON.parse(text);
  } catch (e) {
    // If direct parsing fails, try to extract JSON from markdown code blocks
    const jsonMatch = text.match(/(?:json)?\s*([\s\S]*?)\s*/);
    if (jsonMatch && jsonMatch[1]) {
      try {
        return JSON.parse(jsonMatch[1].trim());
      } catch (parseError) {
        console.warn("Failed to parse JSON from code block:", parseError);
      }
    }
    
    // If that fails, try to find JSON-like structures in the text
    const braceMatch = text.match(/\{[\s\S]*\}/);
    if (braceMatch) {
      try {
        return JSON.parse(braceMatch[0]);
      } catch (parseError) {
        console.warn("Failed to parse JSON from text:", parseError);
      }
    }
    
    // If all else fails, throw the original error
    throw new Error(Failed to parse JSON response: ${text.substring(0, 100)}...);
  }
}