import Link from 'next/link';
import { BookOpen, Upload, MessageSquare, History, Activity } from 'lucide-react';

export default function Home() {
  const steps = [
    {
      title: 'Initialize Workspace',
      description: 'Set up your private knowledge base by providing a Gemini API key in your .env file.',
      icon: <Activity className="w-6 h-6 text-blue-500" />,
    },
    {
      title: 'Upload Documents',
      description: 'Add text files to your workspace. They will be automatically chunked and indexed.',
      icon: <Upload className="w-6 h-6 text-purple-500" />,
    },
    {
      title: 'Ask Questions',
      description: 'Get instant answers with source citations using our advanced RAG pipeline.',
      icon: <MessageSquare className="w-6 h-6 text-green-500" />,
    },
    {
      title: 'View History',
      description: 'Track your last 5 interactions and the sources that helped answer them.',
      icon: <History className="w-6 h-6 text-amber-500" />,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30">
      <section className="relative overflow-hidden pt-24 pb-20 px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            <span>Private Knowledge Q&A</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Your personal knowledge, <br /> augmented by AI.
          </h1>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            A secure, localized workspace to chat with your documents. Simple, fast, and strictly private.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-xl shadow-blue-900/20 w-full sm:w-auto"
            >
              Get Started
            </Link>
            <Link
              href="/status"
              className="px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all border border-slate-700 w-full sm:w-auto"
            >
              System Health
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How it works</h2>
            <p className="text-slate-400">Four simple steps to mastery.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors group">
                <div className="mb-6 inline-block p-3 rounded-lg bg-slate-800 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-slate-900 text-center">
        <p className="text-slate-500 text-sm">Built with Next.js 16 & Google Gemini</p>
      </footer>
    </main>
  );
}
