
import React, { useState, useEffect } from 'react';
import { UserProfile, QuizResult, CareerPath } from '../types';
import { analyzeCareerPotential } from '../services/geminiService';
import { Loader2, ExternalLink, ArrowRight, Star, Clock, ListChecks } from 'lucide-react';

interface RoadmapViewProps {
  profile: UserProfile | null;
  quizResult: QuizResult | null;
  careerPaths: CareerPath[];
  setCareerPaths: (paths: CareerPath[]) => void;
}

const RoadmapView: React.FC<RoadmapViewProps> = ({ profile, quizResult, careerPaths, setCareerPaths }) => {
  const [loading, setLoading] = useState(false);
  const [selectedPath, setSelectedPath] = useState<CareerPath | null>(null);

  useEffect(() => {
    const fetchPaths = async () => {
      if (!profile || !quizResult || careerPaths.length > 0) return;
      setLoading(true);
      try {
        const resultString = `Score: ${quizResult.score}/${quizResult.total}. Skill strengths: ${quizResult.skillBreakdown.map(s => `${s.category}: ${s.value}`).join(', ')}`;
        const paths = await analyzeCareerPotential(profile, resultString);
        setCareerPaths(paths);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchPaths();
  }, [profile, quizResult]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-32 space-y-6">
      <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
      <div className="text-center">
        <h3 className="text-xl font-bold text-slate-800">Generating Career Roadmaps</h3>
        <p className="text-slate-500">Mapping your skills to the high-demand job market...</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
      <div className="border-b pb-4">
        <h2 className="text-3xl font-bold text-slate-800">Recommended Career Paths</h2>
        <p className="text-slate-500 mt-1">AI-curated trajectories based on your unique profile and assessment.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {careerPaths.map((path, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedPath(path)}
            className={`text-left p-6 rounded-3xl border-2 transition-all group relative overflow-hidden ${
              selectedPath?.title === path.title 
              ? 'border-indigo-600 bg-white ring-4 ring-indigo-50' 
              : 'border-white bg-white shadow-sm hover:border-indigo-200 shadow-slate-200'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
                {path.matchScore}% MATCH
              </div>
              <Star className={`${selectedPath?.title === path.title ? 'text-indigo-600' : 'text-slate-200'} fill-current`} size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
              {path.title}
            </h3>
            <p className="text-slate-500 text-sm line-clamp-3 mb-4">
              {path.description}
            </p>
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
              View Roadmap <ArrowRight size={16} />
            </div>
          </button>
        ))}
      </div>

      {selectedPath && (
        <div className="bg-white rounded-3xl border border-indigo-100 shadow-xl overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 p-8 text-white">
            <h3 className="text-2xl font-bold mb-2">{selectedPath.title} - Master Roadmap</h3>
            <p className="opacity-90 max-w-3xl">This comprehensive guide breaks down the skills, resources, and timeline required to succeed as a {selectedPath.title}.</p>
          </div>
          
          <div className="p-8 space-y-12">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-10">
                <h4 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
                  <ListChecks className="text-indigo-600" /> Actionable Phases
                </h4>
                
                <div className="relative space-y-12 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-100">
                  {selectedPath.roadmap.map((step, idx) => (
                    <div key={idx} className="relative pl-10">
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white border-4 border-indigo-600 z-10"></div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <h5 className="font-bold text-indigo-700 uppercase tracking-wider text-sm">{step.phase}</h5>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <Clock size={14} /> {step.duration}
                        </div>
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                        <ul className="space-y-2">
                          {step.tasks.map((task, tidx) => (
                            <li key={tidx} className="flex items-start gap-3 text-slate-600 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></div>
                              {task}
                            </li>
                          ))}
                        </ul>
                        {step.resources.length > 0 && (
                          <div className="pt-4 border-t border-slate-200">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Learning Resources</p>
                            <div className="flex flex-wrap gap-2">
                              {step.resources.map((res, ridx) => (
                                <a 
                                  key={ridx} 
                                  href={res.url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-600 transition-all shadow-sm"
                                >
                                  {res.name} <ExternalLink size={12} />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-indigo-50 rounded-3xl p-6 border border-indigo-100 space-y-4">
                  <h4 className="font-bold text-indigo-900 text-lg">Skill Gap Analysis</h4>
                  <p className="text-sm text-indigo-800 opacity-80">We've identified {selectedPath.skillsToAcquire.length} critical skills you need to develop to qualify for this path.</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedPath.skillsToAcquire.map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-white text-indigo-700 rounded-xl text-xs font-bold border border-indigo-200 shadow-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50 rounded-3xl p-6 border border-amber-100 space-y-4">
                  <h4 className="font-bold text-amber-900 text-lg">AI Insight</h4>
                  <p className="text-sm text-amber-800 italic leading-relaxed">
                    "This path leverages your strong foundational knowledge in {profile?.major} while challenging your {quizResult?.skillBreakdown[0]?.category} skills which showed high potential in our assessment."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoadmapView;
