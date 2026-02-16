import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        const history = db.prepare('SELECT * FROM history ORDER BY created_at DESC LIMIT 5').all();
        return NextResponse.json(history);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
