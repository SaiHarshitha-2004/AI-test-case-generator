import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { Sparkles, ArrowLeft, Terminal, Bot, Copy, CheckCircle2 } from 'lucide-react';

const ProjectView = () => {
  const { id } = useParams();
  const [requirement, setRequirement] = useState('');
  const [testCases, setTestCases] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!requirement.trim()) return;
    setGenerating(true);
    setTestCases(null);
    try {
      const res = await api.post(`/projects/${id}/generate`, { requirementContext: requirement });
      setTestCases(res.data.generatedTests);
    } catch (err) {
      console.error(err);
      // fallback mock behavior for testing the UI
      setTestCases({
        testSuiteName: "Fallback Mock Test Suite",
        tests: [{ id: "TC-ERR", type: "error", title: "API Endpoint not fully working yet", expectedResult: "Review backend connection." }]
      });
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (!testCases) return;
    navigator.clipboard.writeText(JSON.stringify(testCases, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col flex-1 pb-10">
      <div className="mb-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <div className="bg-indigo-500/20 p-2.5 rounded-xl border border-indigo-500/30">
          <Bot className="w-7 h-7 text-indigo-400" />
        </div>
        <h1 className="text-3xl font-bold text-white">AI Generator Window</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 flex-1">
        {/* Left Side: Input Panel */}
        <div className="flex-1 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
            <h3 className="font-semibold text-slate-200">Requirements or User Story</h3>
            <span className="text-xs font-medium text-slate-500 bg-slate-800 px-2.5 py-1 rounded-md">Input Context</span>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <textarea 
              value={requirement}
              onChange={e => setRequirement(e.target.value)}
              placeholder="Paste your user story, acceptance criteria, or code snippet here..."
              className="flex-1 w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 text-slate-300 resize-none custom-scrollbar"
              style={{ minHeight: '300px' }}
            />
            <button 
              onClick={handleGenerate}
              disabled={generating || !requirement.trim()}
              className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-white font-medium py-3.5 rounded-xl shadow-lg shadow-indigo-500/20 transition-all flex justify-center items-center gap-2 disabled:cursor-not-allowed group"
            >
              {generating ? (
                <>
                  <Sparkles className="w-5 h-5 animate-pulse text-indigo-300" />
                  Generating Intelligence...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Generate AI Test Cases
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Side: Output Panel */}
        <div className="flex-[1.2] flex flex-col bg-[#0d1117] border border-slate-800 rounded-2xl overflow-hidden shadow-xl relative group font-mono">
          <div className="px-6 py-4 border-b border-slate-800/80 bg-slate-900 border-l-[3px] border-l-blue-500 flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-blue-400" />
              <h3 className="font-semibold text-slate-300 text-sm tracking-wide">GENERATED OUTPUT</h3>
            </div>
            {testCases && (
              <button onClick={copyToClipboard} className="text-slate-400 hover:text-white transition-colors" title="Copy JSON">
                {copied ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
              </button>
            )}
          </div>
          
          <div className="p-6 flex-1 overflow-auto custom-scrollbar relative">
            {!testCases && !generating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-30 pointer-events-none">
                <Bot className="w-16 h-16 text-slate-600 mb-4" />
                <p className="text-slate-500 text-lg">Awaiting Context...</p>
              </div>
            )}
            
            {generating && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0d1117]/80 backdrop-blur-sm z-20">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-3 h-3 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-3 h-3 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <p className="text-indigo-400 animate-pulse font-medium text-sm tracking-widest mt-2">ANALYZING REQUIREMENTS</p>
              </div>
            )}

            {testCases && !generating && (
              <pre className="text-[13px] text-green-400/90 leading-relaxed font-mono whitespace-pre-wrap animate-in fade-in duration-500">
                {JSON.stringify(testCases, null, 2)}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectView;
