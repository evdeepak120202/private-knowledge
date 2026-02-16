import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-001' });
export const embeddingModel = genAI.getGenerativeModel({ model: 'gemini-embedding-001' });

export async function getEmbedding(text: string) {
    if (!apiKey) throw new Error('GEMINI_API_KEY is not set');
    const result = await embeddingModel.embedContent(text);
    return result.embedding.values;
}

export async function generateAnswer(prompt: string) {
    if (!apiKey) throw new Error('GEMINI_API_KEY is not set');
    const result = await model.generateContent(prompt);
    return result.response.text();
}
