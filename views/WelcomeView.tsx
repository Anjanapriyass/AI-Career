
import React from 'react';
import { Sparkles, Target, TrendingUp, BookOpen, ChevronRight } from 'lucide-react';

interface WelcomeViewProps {
  onStart: () => void;
}

const WelcomeView: React.FC<WelcomeViewProps> = ({ onStart }) => {
  return (
    <div className="space-y-12 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="text-center space-y-6">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Navigate Your Future with <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
            Intelligent Guidance
          </span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Using advanced Google Gemini generative AI to bridge the gap between your current skills and your dream career.
        </p>
        <button 
          onClick={onStart}
          className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center gap-2 mx-auto"
        >
          Get Started
          <ChevronRight size={20} />
        </button>
      </section>

      <div className="grid md:grid-cols-2 gap-6 mt-16">
        <FeatureCard 
          icon={<Sparkles className="text-indigo-600" />}
          title="AI Profile Analysis"
          description="Build a comprehensive digital twin of your professional self using demographics, interests, and academic data."
        />
        <FeatureCard 
          icon={<Target className="text-emerald-600" />}
          title="Dynamic Aptitude Testing"
          description="Experience real-time generated quizzes that adapt to your profile and identify hidden strengths."
        />
        <FeatureCard 
          icon={<TrendingUp className="text-amber-600" />}
          title="Career Roadmaps"
          description="Get multi-phase action plans with resources and timelines tailored to your specific career goals."
        />
        <FeatureCard 
          icon={<BookOpen className="text-blue-600" />}
          title="Learning Pathways"
          description="Discover the best online resources and courses to close the skill gap in your chosen field."
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex gap-4">
    <div className="bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
      {icon}
    </div>
    <div>
      <h3 className="font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

export default WelcomeView;
