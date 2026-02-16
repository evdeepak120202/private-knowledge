import { NextRequest, NextResponse } from 'next/server';
import { v4 } from 'uuid';
import db from '@/lib/db';
import { getEmbedding, generateAnswer } from '@/lib/gemini';
import { searchSimilarChunks } from '@/lib/vector-store';

export async function POST(req: NextRequest) {
    try {
        const { question } = await req.json();

        if (!question) {
            return NextResponse.json({ error: 'Question is required' }, { status: 400 });
        }

        const queryEmbedding = await getEmbedding(question);

        const searchResults = await searchSimilarChunks(queryEmbedding);

        const context = searchResults
            .map(r => `[Source: ${r.documentName}] ${r.content}`)
            .join('\n\n');

        const prompt = `
      Answer the user question based ONLY on the provided context. 
      If the answer is not in the context, say "I don't have enough information to answer this question."
      
      Context:
      ${context}
      
      Question: ${question}
      
      Answer clearly and concisely.
    `;

        const answer = await generateAnswer(prompt);

        const historyId = v4();
        const historyData = {
            id: historyId,
            question,
            answer,
            sources: JSON.stringify(searchResults.map(r => ({ name: r.documentName, content: r.content })))
        };

        db.prepare('INSERT INTO history (id, question, answer, sources) VALUES (?, ?, ?, ?)')
            .run(historyData.id, historyData.question, historyData.answer, historyData.sources);

        return NextResponse.json(historyData);
    } catch (error: any) {
        console.error('Chat error:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
