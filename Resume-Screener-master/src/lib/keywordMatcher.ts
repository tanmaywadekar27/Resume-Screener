export function matchKeywords(jd: string, resume: string) {
  const jdLower = jd.toLowerCase();
  const resumeLower = resume.toLowerCase();

  const commonTechSkills = [
    'react', 'javascript', 'typescript', 'node', 'nodejs', 'python', 'java', 'c++', 'go', 'rust',
    'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'sql', 'nosql', 'mongodb', 'postgresql', 
    'agile', 'scrum', 'css', 'html', 'git', 'ci/cd', 'machine learning', 'ai', 'project management',
    'leadership', 'communication', 'sales', 'marketing', 'seo', 'figma', 'design'
  ];

  const jdSkills = commonTechSkills.filter(skill => jdLower.includes(skill));
  const resumeSkills = commonTechSkills.filter(skill => resumeLower.includes(skill));

  const matchingStrengths = jdSkills.filter(skill => resumeSkills.includes(skill));
  const missingSkills = jdSkills.filter(skill => !resumeSkills.includes(skill));

  let score = 0;
  let exactMatches: string[] = [];

  if (jdSkills.length === 0) {
    const jdWords = Array.from(new Set(jdLower.match(/\b[a-z]{5,}\b/g) || []));
    const matchingWords = jdWords.filter(word => resumeLower.includes(word));
    score = jdWords.length > 0 ? Math.round((matchingWords.length / jdWords.length) * 100) : 50;
    
    matchingStrengths.push(`${matchingWords.length} important keywords match from description`);
    if(score < 50) missingSkills.push("Missing core vocabulary from the job description");
    exactMatches = matchingWords;
  } else {
    score = Math.round((matchingStrengths.length / jdSkills.length) * 100);
    exactMatches = matchingStrengths;
  }

  score = Math.max(0, Math.min(100, score)); // normalize 0-100

  let verdict = '';
  if (score >= 80) verdict = 'Excellent Fit! Candidate possesses most required skills (Basic Analysis).';
  else if (score >= 50) verdict = 'Potential Match. Candidate has some relevant skills but gaps exist (Basic Analysis).';
  else verdict = 'Low Fit. Significant skill gaps based on keyword analysis.';

  return {
    score,
    matchingStrengths: matchingStrengths.length > 0 ? matchingStrengths.map(s => s.charAt(0).toUpperCase() + s.slice(1)) : ['General experience match'],
    missingSkills: missingSkills.length > 0 ? missingSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1)) : ['None detected'],
    matchedKeywords: exactMatches,
    verdict
  };
}
