import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    const status = {
        backend: 'Healthy',
        database: 'Healthy',
        llm: 'Healthy',
        timestamp: new Date().toISOString()
    };

    try {
        db.prepare('SELECT 1').get();
    } catch (e) {
        status.database = 'Unhealthy';
    }

    if (!process.env.GEMINI_API_KEY) {
        status.llm = 'Unconfigured';
    }

    return NextResponse.json(status);
}
