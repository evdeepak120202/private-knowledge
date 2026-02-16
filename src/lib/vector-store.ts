import db from './db';

export interface Chunk {
    id: string;
    document_id: string;
    content: string;
    embedding: number[];
}

export interface SearchResult {
    content: string;
    documentName: string;
    score: number;
}

function cosineSimilarity(a: number[], b: number[]) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < a.length; i++) {
        dotProduct += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export async function searchSimilarChunks(queryEmbedding: number[], limit = 3): Promise<SearchResult[]> {
    const chunks = db.prepare(`
    SELECT c.content, d.name as documentName, c.embedding 
    FROM chunks c 
    JOIN documents d ON c.document_id = d.id
  `).all() as any[];

    const results = chunks.map(chunk => {
        const embedding = JSON.parse(chunk.embedding);
        return {
            content: chunk.content,
            documentName: chunk.documentName,
            score: cosineSimilarity(queryEmbedding, embedding)
        };
    });

    return results
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
}
