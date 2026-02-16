'use client';

import { useState, useEffect } from 'react';
import { Heart, Database, Cpu, Globe, CheckCircle2, XCircle, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

export default function StatusPage() {
    const [status, setStatus] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const fetchStatus = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/health');
            const data = await res.json();
            setStatus(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatus();
    }, []);

    const StatusCard = ({ title, status, icon: Icon, color }: any) => (
        <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center text-center">
            <div className={`p-4 rounded-full bg-slate-800 mb-6 font-bold ${color}`}>
                <Icon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <div className="flex items-center gap-2">
                {status === 'Healthy' ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                ) : (
                    <XCircle className="w-4 h-4 text-red-500" />
                )}
                <span className={`font-semibold ${status === 'Healthy' ? 'text-green-500' : 'text-red-500'}`}>
                    {status || 'Unknown'}
                </span>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center p-6">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <Heart className="w-12 h-12 text-red-500 mx-auto mb-4 animate-pulse" />
                    <h1 className="text-4xl font-bold bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent">
                        System pulse
                    </h1>
                    <p className="text-slate-400 mt-2">Real-time connectivity and health report.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <StatusCard title="Backend Server" status={status?.backend} icon={Globe} color="text-blue-400" />
                    <StatusCard title="Knowledge DB" status={status?.database} icon={Database} color="text-purple-400" />
                    <StatusCard title="Gemini AI" status={status?.llm} icon={Cpu} color="text-green-400" />
                </div>

                <div className="flex flex-col items-center gap-6">
                    <button
                        onClick={fetchStatus}
                        disabled={loading}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-medium transition-all"
                    >
                        <RefreshCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        Refresh Status
                    </button>

                    <Link href="/" className="text-slate-500 hover:text-slate-400 text-sm underline underline-offset-4">
                        Back to Home
                    </Link>
                </div>

                {status && (
                    <p className="text-center text-slate-600 text-xs mt-12 italic">
                        Last check: {new Date(status.timestamp).toLocaleString()}
                    </p>
                )}
            </div>
        </div>
    );
}
