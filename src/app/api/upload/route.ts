import { NextRequest, NextResponse } from 'next/server';
import { v4 } from 'uuid';
import db from '@/lib/db';
import { getEmbedding } from '@/lib/gemini';

export async function POST(req: NextRequest) {
    try {
        const { name, content } = await req.json();

        if (!name || !content) {
            return NextResponse.json({ error: 'Name and content are required' }, { status: 400 });
        }

        const docId = v4();

        db.prepare('INSERT INTO documents (id, name, content) VALUES (?, ?, ?)').run(docId, name, content);

        const chunks = content.split('\n').filter((c: string) => c.trim().length > 0);

        for (const chunkContent of chunks) {
            const chunkId = v4();
            const embedding = await getEmbedding(chunkContent);

            db.prepare('INSERT INTO chunks (id, document_id, content, embedding) VALUES (?, ?, ?, ?)')
                .run(chunkId, docId, chunkContent, JSON.stringify(embedding));
        }

        return NextResponse.json({ message: 'Document uploaded and indexed successfully', id: docId });
    } catch (error: any) {
        console.error('Upload error:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
