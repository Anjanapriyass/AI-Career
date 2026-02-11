
import React from 'react';
import { UserProfile, QuizResult } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { Trophy, Zap, Target, BookOpen } from 'lucide-react';

interface DashboardViewProps {
  profile: UserProfile | null;
  quizResult: QuizResult | null;
  onExploreRoadmaps: () => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ profile, quizResult, onExploreRoadmaps }) => {
  if (!quizResult) return <div className="text-center py-20 text-slate-500">Complete the quiz to see your analytics.</div>;

  const COLORS = ['#4f46e5', '#7c3aed', '#db2777', '#2563eb', '#059669'];

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Skill Visualization</h2>
          <p className="text-slate-500">Deep dive into your professional capabilities.</p>
        </div>
        <div className="bg-indigo-600 text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-lg shadow-indigo-100">
          <Trophy className="text-amber-400" />
          <div className="leading-tight">
            <p className="text-xs opacity-80 font-medium">QUIZ SCORE</p>
            <p className="text-xl font-bold">{quizResult.score} / {quizResult.total}</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Target className="text-indigo-600" size={20} />
            <h3 className="font-bold text-slate-700">Competency Radar</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={quizResult.skillBreakdown}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="category" tick={{ fill: '#64748b', fontSize: 12 }} />
                <Radar
                  name="Proficiency"
                  dataKey="value"
                  stroke="#4f46e5"
                  fill="#4f46e5"
                  fillOpacity={0.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-center text-slate-400">Based on your academic profile and recent quiz performance.</p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="text-amber-600" size={20} />
            <h3 className="font-bold text-slate-700">Skill Benchmarking</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quizResult.skillBreakdown} layout="vertical" margin={{ left: 40, right: 30 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="category" type="category" tick={{ fill: '#64748b', fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                  {quizResult.skillBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-slate-500">Advanced (&gt;80)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
              <span className="text-slate-500">Intermediate (60-80)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white rounded-3xl p-10 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
        <div className="space-y-4 flex-1">
          <h3 className="text-2xl font-bold">Ready for the Next Step?</h3>
          <p className="text-slate-300">Our AI has analyzed your skills and is ready to build personalized career roadmaps that guarantee growth.</p>
          <div className="flex flex-wrap gap-4 pt-4">
            <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full text-sm">
              <BookOpen size={16} className="text-indigo-400" />
              1,000+ Curated Resources
            </div>
            <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full text-sm">
              <Target size={16} className="text-emerald-400" />
              Direct Job Market Alignment
            </div>
          </div>
        </div>
        <button 
          onClick={onExploreRoadmaps}
          className="bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-indigo-500/20 shrink-0"
        >
          Explore Career Roads
        </button>
      </div>
    </div>
  );
};

export default DashboardView;
