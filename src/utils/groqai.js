import Groq from 'groq-sdk';
import { GROQAI_KEY } from './constants';

const groqai = new Groq({
  apiKey: GROQAI_KEY,
  dangerouslyAllowBrowser: true
});

export default groqai;