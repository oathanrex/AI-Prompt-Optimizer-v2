
import type { OptimizedPrompt } from '../types';

const TASK_KEYWORDS: { [key: string]: string[] } = {
  writing: ['write', 'create', 'draft', 'compose', 'generate text', 'article', 'blog post', 'essay'],
  coding: ['code', 'script', 'function', 'program', 'develop', 'implement', 'debug', 'javascript', 'python', 'react'],
  summarization: ['summarize', 'summary', 'tl;dr', 'condense', 'abstract', 'gist', 'shorten'],
  explanation: ['explain', 'describe', 'what is', 'how does', 'clarify', 'define'],
  translation: ['translate', 'in another language', 'convert to'],
  analysis: ['analyze', 'review', 'critique', 'evaluate', 'assess', 'compare'],
  'Q&A': ['what', 'who', 'when', 'where', 'why', 'how', '?'],
  creative: ['imagine', 'story', 'poem', 'lyrics', 'joke', 'idea for'],
};

const DOMAIN_KEYWORDS: { [key: string]: string[] } = {
  'Software Development': ['javascript', 'python', 'java', 'c++', 'html', 'css', 'react', 'vue', 'angular', 'node.js', 'api', 'database', 'git', 'docker'],
  'Digital Marketing': ['seo', 'marketing', 'social media', 'advertising', 'content strategy', 'email campaign', 'google ads'],
  'Data Science': ['data analysis', 'machine learning', 'statistics', 'visualization', 'pandas', 'numpy', 'scikit-learn'],
  'Business': ['business plan', 'startup', 'finance', 'management', 'product strategy', 'swot analysis'],
  'Education': ['lesson plan', 'teacher', 'student', 'curriculum', 'learning objective'],
};

const CLARITY_REPLACEMENTS: { [key: string]: string } = {
    'make it better': 'improve the clarity, conciseness, and engagement of the following text',
    'fix this': 'identify and correct any grammatical errors, spelling mistakes, or awkward phrasing in the following text',
    'think about': 'analyze and provide a detailed explanation of',
    'some ideas for': 'generate a list of creative and actionable ideas for',
    'do something with this data': 'analyze the provided data, identify key trends or insights, and present them in a structured format (e.g., a summary table or bullet points)',
};

const detectCategory = (text: string, keywordsMap: { [key: string]: string[] }): string | null => {
  const lowerText = text.toLowerCase();
  let bestMatch: string | null = null;
  let maxScore = 0;

  for (const category in keywordsMap) {
    let score = 0;
    keywordsMap[category].forEach(keyword => {
      if (lowerText.includes(keyword)) {
        score++;
      }
    });
    if (score > maxScore) {
      maxScore = score;
      bestMatch = category;
    }
  }
  return bestMatch;
};


export const optimizePrompt = (rawPrompt: string): OptimizedPrompt => {
  let score = 2;
  let optimizedText = rawPrompt;

  // 1. Improve clarity with replacements
  for (const phrase in CLARITY_REPLACEMENTS) {
    if (optimizedText.toLowerCase().includes(phrase)) {
      optimizedText = optimizedText.replace(new RegExp(phrase, 'gi'), CLARITY_REPLACEMENTS[phrase]);
      score = Math.min(10, score + 1);
    }
  }

  // 2. Detect Task and Domain
  const task = detectCategory(optimizedText, TASK_KEYWORDS);
  const domain = detectCategory(optimizedText, DOMAIN_KEYWORDS);

  // 3. Add System Role
  let systemRole = "You are a helpful AI assistant.";
  if (domain) {
    systemRole = `You are an expert in ${domain}.`;
    score = Math.min(10, score + 2);
  } else if (task) {
    systemRole = `You are an AI specialized in ${task}.`;
    score = Math.min(10, score + 1);
  }

  // 4. Structure the prompt
  const finalPrompt = `
${systemRole}

# GOAL
${task ? `To ${task.toLowerCase()} based on the user's request.` : 'To accomplish the primary objective outlined in the task section.'}

# TASK
${optimizedText}

# REQUIREMENTS
- The output must be clear, concise, and accurate.
- Follow all instructions precisely.
${!optimizedText.toLowerCase().includes('format') ? '- If generating content, ensure it is well-structured and easy to read.' : ''}

# OUTPUT FORMAT
${optimizedText.toLowerCase().includes('json') ? 'Provide the output as a valid JSON object.' : 
   optimizedText.toLowerCase().includes('list') ? 'Provide the output as a bulleted list.' :
   optimizedText.toLowerCase().includes('table') ? 'Provide the output in a markdown table.' :
  'Provide the output in clean, well-formatted Markdown.'}
`;

  // 5. Final scoring
  if (rawPrompt.length > 50) score = Math.min(10, score + 1);
  if (rawPrompt.length > 150) score = Math.min(10, score + 1);
  if (rawPrompt.split(' ').length > 20) score = Math.min(10, score + 1);
  if (/[?]/g.test(rawPrompt)) score = Math.min(10, score + 1);
  if (task && domain) score = Math.min(10, score + 1);


  return {
    text: finalPrompt.trim().replace(/^\s*[\r\n]/gm, ''),
    score: Math.max(1, Math.min(10, Math.round(score))),
  };
};
