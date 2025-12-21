import Groq from 'groq-sdk';

const groqai = new Groq({
  apiKey: import.meta.env.VITE_GROQAI_KEY,
  dangerouslyAllowBrowser: true
});

export default groqai;