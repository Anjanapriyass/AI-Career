
import React, { useState, useEffect } from 'react';
import { UserProfile, QuizQuestion, QuizResult } from '../types';
import { generateAptitudeQuiz } from '../services/geminiService';
import { Loader2, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface QuizViewProps {
  profile: UserProfile | null;
  questions: QuizQuestion[];
  setQuizQuestions: (questions: QuizQuestion[]) => void;
  onQuizComplete: (result: QuizResult) => void;
}

const QuizView: React.FC<QuizViewProps> = ({ profile, questions, setQuizQuestions, onQuizComplete }) => {
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const fetchQuiz = async () => {
    if (!profile) return;
    setLoading(true);
    try {
      const q = await generateAptitudeQuiz(profile);
      setQuizQuestions(q);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (questions.length === 0 && profile) {
      fetchQuiz();
    }
  }, [profile]);

  if (!profile) return <div className="p-8 text-center text-slate-500">Please complete your profile first.</div>;
  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20 space-y-4">
      <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
      <p className="text-slate-600 font-medium">Gemini is generating a personalized assessment for you...</p>
    </div>
  );

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentIndex]: optionIndex });
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) score++;
    });

    const categories = Array.from(new Set(profile.skills.concat(profile.major)));
    const skillBreakdown = categories.slice(0, 5).map(cat => ({
      category: cat,
      value: Math.floor(Math.random() * 40) + 60 + (score * 5) // Mock logic based on score
    }));

    onQuizComplete({
      score,
      total: questions.length,
      skillBreakdown
    });
  };

  const currentQuestion = questions[currentIndex];

  if (questions.length === 0) return null;

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Skill Assessment</h2>
            <p className="text-slate-500">Question {currentIndex + 1} of {questions.length}</p>
          </div>
          <div className="text-indigo-600 font-bold text-lg">
            {Math.round(((currentIndex) / questions.length) * 100)}% Complete
          </div>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-500" 
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
        <h3 className="text-xl font-semibold text-slate-800 mb-8 leading-relaxed">
          {currentQuestion.question}
        </h3>

        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group ${
                answers[currentIndex] === idx 
                ? 'border-indigo-600 bg-indigo-50/50' 
                : 'border-slate-100 hover:border-indigo-200 bg-white'
              }`}
            >
              <span className={`font-medium ${answers[currentIndex] === idx ? 'text-indigo-700' : 'text-slate-600'}`}>
                {option}
              </span>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                answers[currentIndex] === idx ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300'
              }`}>
                {answers[currentIndex] === idx && <CheckCircle2 className="text-white w-4 h-4" />}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <button
            disabled={answers[currentIndex] === undefined}
            onClick={nextQuestion}
            className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            {currentIndex === questions.length - 1 ? 'See Results' : 'Next Question'}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div className="mt-8 flex items-start gap-4 p-4 bg-amber-50 rounded-xl border border-amber-100">
        <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={20} />
        <p className="text-amber-800 text-sm">
          <strong>Pro-tip:</strong> These questions are generated uniquely for your profile to test both your claimed skills and potential adaptability in the {profile.major} field.
        </p>
      </div>
    </div>
  );
};

export default QuizView;
