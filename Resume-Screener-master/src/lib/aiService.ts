export async function evaluateWithAI(jd: string, resumeText: string, apiKey: string) {
  const prompt = `You are an expert technical recruiter matching candidates to job descriptions.
Job Description:
${jd}

Candidate Resume:
${resumeText}

Analyze how well this candidate fits the job description. Output your analysis ONLY in the following JSON format precisely, do not wrap in markdown or anything else:
{
  "score": <number between 0-100 indicating percentage fit>,
  "matchingStrengths": ["string", "string"],
  "matchedKeywords": ["exact word or short phrase from resume that matches JD", "another exact word"],
  "missingSkills": ["string", "string"],
  "verdict": "<short string with your final 1-2 sentence verdict>"
}`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.2
    })
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "Failed to communicate with OpenAI");
  }

  const data = await response.json();
  const rawContent = data.choices[0].message.content;
  
  try {
    const cleaned = rawContent.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Failed to parse JSON", rawContent);
    throw new Error("AI returned invalid data format.");
  }
}
