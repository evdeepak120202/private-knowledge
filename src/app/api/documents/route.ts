import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const docs = db.prepare('SELECT id, name, created_at FROM documents ORDER BY created_at DESC').all();
        return NextResponse.json(docs);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
