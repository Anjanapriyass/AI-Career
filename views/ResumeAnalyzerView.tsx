
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { analyzeResumeMatch } from '../services/geminiService';
import { FileSearch, Upload, Loader2, CheckCircle, XCircle, Lightbulb } from 'lucide-react';

interface ResumeAnalyzerViewProps {
  profile: UserProfile | null;
}

const ResumeAnalyzerView: React.FC<ResumeAnalyzerViewProps> = ({ profile }) => {
  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const handleAnalysis = async () => {
    if (!resumeText || !jdText) return;
    setLoading(true);
    try {
      const result = await analyzeResumeMatch(resumeText, jdText);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-500">
      <div className="border-b pb-4">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <FileSearch className="text-indigo-600" /> Resume Analyzer
        </h2>
        <p className="text-slate-500 mt-1">Check how well your current resume matches a target Job Description.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">
              <Upload size={18} className="text-slate-400" /> Paste Resume Content
            </h3>
            <textarea 
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              className="w-full h-48 bg-slate-50 border rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
              placeholder="Copy and paste your resume text here..."
            />
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">
              <FileSearch size={18} className="text-slate-400" /> Target Job Description
            </h3>
            <textarea 
              value={jdText}
              onChange={e => setJdText(e.target.value)}
              className="w-full h-48 bg-slate-50 border rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
              placeholder="Paste the job description you're aiming for..."
            />
          </div>

          <button 
            onClick={handleAnalysis}
            disabled={loading || !resumeText || !jdText}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-xl shadow-indigo-200"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Run Compatibility Analysis'}
          </button>
        </div>

        <div className="space-y-6">
          {analysis ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-in zoom-in-95 duration-500">
              <div className="bg-indigo-600 p-8 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold">Compatibility Result</h3>
                  <p className="opacity-80">AI Evaluation Report</p>
                </div>
                <div className="bg-white/20 w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold backdrop-blur-md">
                  {analysis.score}%
                </div>
              </div>
              
              <div className="p-8 space-y-8">
                <section>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Key Strengths</h4>
                  <div className="grid gap-2">
                    {analysis.strengths.map((s: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-emerald-50 rounded-xl text-emerald-800 text-sm">
                        <CheckCircle size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        {s}
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Missing Keywords/Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingSkills.map((s: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-rose-50 border border-rose-100 rounded-lg text-rose-700 text-xs font-bold">
                        <XCircle size={14} className="text-rose-400" />
                        {s}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 space-y-3">
                  <h4 className="font-bold text-indigo-900 flex items-center gap-2">
                    <Lightbulb className="text-indigo-600" size={18} /> Optimization Tips
                  </h4>
                  <ul className="space-y-2">
                    {analysis.suggestions.map((s: string, i: number) => (
                      <li key={i} className="text-indigo-800 text-sm flex items-start gap-2">
                        <span className="text-indigo-400">•</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center text-slate-400">
              <FileSearch size={48} className="mb-4 opacity-20" />
              <p className="font-medium">Complete the form to see your compatibility report.</p>
              <p className="text-sm mt-2">We analyze semantic matching, skill density, and experience relevance.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzerView;
