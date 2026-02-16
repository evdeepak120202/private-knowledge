'use client';

import { useState, useEffect } from 'react';
import { Upload, MessageSquare, FileText, Send, History, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
    const [documents, setDocuments] = useState<any[]>([]);
    const [history, setHistory] = useState<any[]>([]);
    const [question, setQuestion] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [isAsking, setIsAsking] = useState(false);
    const [answer, setAnswer] = useState<any>(null);
    const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    useEffect(() => {
        fetchDocs();
        fetchHistory();
    }, []);

    const fetchDocs = async () => {
        const res = await fetch('/api/documents');
        const data = await res.json();
        if (Array.isArray(data)) setDocuments(data);
    };

    const fetchHistory = async () => {
        const res = await fetch('/api/history');
        const data = await res.json();
        if (Array.isArray(data)) setHistory(data);
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        setUploadStatus(null);
        try {
            const content = await file.text();
            const res = await fetch('/api/upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: file.name, content }),
            });
            const data = await res.json();
            if (res.ok) {
                setUploadStatus({ type: 'success', message: 'File indexed!' });
                fetchDocs();
            } else {
                setUploadStatus({ type: 'error', message: data.error });
            }
        } catch (err) {
            setUploadStatus({ type: 'error', message: 'Failed to upload' });
        } finally {
            setIsUploading(false);
        }
    };

    const handleAsk = async () => {
        if (!question.trim()) return;
        setIsAsking(true);
        setAnswer(null);
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question }),
            });
            const data = await res.json();
            if (res.ok) {
                setAnswer(data);
                fetchHistory();
                setQuestion('');
            } else {
                alert(data.error);
            }
        } catch (err) {
            alert('Failed to ask question');
        } finally {
            setIsAsking(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 p-6 md:p-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

                <div className="lg:col-span-4 space-y-8">
                    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Upload className="w-5 h-5 text-blue-400" />
                            Upload Knowledge
                        </h2>
                        <label className="block w-full cursor-pointer">
                            <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${isUploading ? 'border-blue-500 bg-blue-500/5' : 'border-slate-700 hover:border-slate-500 bg-slate-800/50'}`}>
                                {isUploading ? (
                                    <Loader2 className="w-8 h-8 mx-auto animate-spin text-blue-500" />
                                ) : (
                                    <FileText className="w-8 h-8 mx-auto mb-2 text-slate-500" />
                                )}
                                <span className="text-sm text-slate-400 block mt-2">Click to select .txt file</span>
                                <input type="file" accept=".txt" onChange={handleFileUpload} className="hidden" disabled={isUploading} />
                            </div>
                        </label>
                        {uploadStatus && (
                            <div className={`mt-4 p-3 rounded-lg text-sm flex items-center gap-2 ${uploadStatus.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                                {uploadStatus.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                                {uploadStatus.message}
                            </div>
                        )}
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-purple-400" />
                            Documents ({documents.length})
                        </h2>
                        <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                            {documents.length === 0 ? (
                                <p className="text-slate-500 text-sm text-center py-4">No documents yet.</p>
                            ) : (
                                documents.map((doc) => (
                                    <div key={doc.id} className="p-3 rounded-lg bg-slate-800 border border-slate-700 flex items-center gap-3">
                                        <FileText className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm truncate font-medium">{doc.name}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <History className="w-5 h-5 text-amber-400" />
                            Recent Activity
                        </h2>
                        <div className="space-y-4">
                            {history.length === 0 ? (
                                <p className="text-slate-500 text-sm text-center py-4">No history yet.</p>
                            ) : (
                                history.map((h) => (
                                    <div key={h.id} className="border-l-2 border-slate-700 pl-4 py-1">
                                        <p className="text-sm font-medium text-slate-300 line-clamp-1">{h.question}</p>
                                        <p className="text-xs text-slate-500 mt-1">{new Date(h.created_at).toLocaleTimeString()}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8 space-y-8">
                    <div className="h-full flex flex-col p-6 rounded-2xl bg-slate-900 border border-slate-800">
                        <div className="flex-1 flex flex-col">
                            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                                <MessageSquare className="w-6 h-6 text-green-400" />
                                Ask your Knowledge
                            </h2>
                            <p className="text-slate-400 mb-8 border-b border-slate-800 pb-4">
                                Answers are derived strictly from your uploaded documents.
                            </p>

                            <div className="flex-1 min-h-[400px] mb-6 overflow-y-auto space-y-6 pr-4 custom-scrollbar">
                                {!answer && !isAsking && (
                                    <div className="h-full flex items-center justify-center text-slate-600 italic">
                                        Ask something to see the magic...
                                    </div>
                                )}

                                {answer && (
                                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
                                        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                                            <p className="text-sm text-slate-500 mb-2 uppercase tracking-wider font-bold">Answer</p>
                                            <p className="text-lg leading-relaxed">{answer.answer}</p>
                                        </div>

                                        <div className="space-y-3">
                                            <p className="text-sm text-slate-500 uppercase tracking-wider font-bold px-2">Sources Found</p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {JSON.parse(answer.sources).map((src: any, i: number) => (
                                                    <div key={i} className="p-4 rounded-xl bg-slate-800 border border-slate-700 hover:border-blue-500/50 transition-colors">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <FileText className="w-3 h-3 text-blue-400" />
                                                            <span className="text-xs font-bold text-blue-400 truncate">{src.name}</span>
                                                        </div>
                                                        <p className="text-xs text-slate-400 line-clamp-3 italic">"{src.content}"</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {isAsking && (
                                    <div className="flex items-center gap-3 text-blue-400 animate-pulse">
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Thinking... Searching through your knowledge...</span>
                                    </div>
                                )}
                            </div>

                            <div className="relative">
                                <input
                                    type="text"
                                    value={question}
                                    onChange={(e) => setQuestion(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                                    placeholder="Ask about your documents..."
                                    className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-medium placeholder:text-slate-600"
                                    disabled={isAsking}
                                />
                                <button
                                    onClick={handleAsk}
                                    disabled={isAsking || !question.trim()}
                                    className="absolute right-2 top-2 bottom-2 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white transition-all flex items-center justify-center"
                                >
                                    {isAsking ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
