
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import { AppTab, UserProfile, QuizQuestion, QuizResult, CareerPath } from './types';
import WelcomeView from './views/WelcomeView';
import ProfileView from './views/ProfileView';
import ResumeAnalyzerView from './views/ResumeAnalyzerView';
import QuizView from './views/QuizView';
import DashboardView from './views/DashboardView';
import RoadmapView from './views/RoadmapView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.WELCOME);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [careerPaths, setCareerPaths] = useState<CareerPath[]>([]);

  // Local storage persistence
  useEffect(() => {
    const savedProfile = localStorage.getItem('pathfinder_profile');
    if (savedProfile) setProfile(JSON.parse(savedProfile));
  }, []);

  const handleProfileSave = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem('pathfinder_profile', JSON.stringify(updatedProfile));
    setActiveTab(AppTab.QUIZ);
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8 overflow-auto h-screen">
        <div className="max-w-5xl mx-auto pb-20">
          {activeTab === AppTab.WELCOME && (
            <WelcomeView onStart={() => setActiveTab(AppTab.PROFILE)} />
          )}
          
          {activeTab === AppTab.PROFILE && (
            <ProfileView initialProfile={profile} onSave={handleProfileSave} />
          )}

          {activeTab === AppTab.RESUME && (
            <ResumeAnalyzerView profile={profile} />
          )}

          {activeTab === AppTab.QUIZ && (
            <QuizView 
              profile={profile} 
              onQuizComplete={(result) => {
                setQuizResult(result);
                setActiveTab(AppTab.DASHBOARD);
              }}
              setQuizQuestions={setQuizQuestions}
              questions={quizQuestions}
            />
          )}

          {activeTab === AppTab.DASHBOARD && (
            <DashboardView 
              profile={profile} 
              quizResult={quizResult} 
              onExploreRoadmaps={() => setActiveTab(AppTab.ROADMAP)}
            />
          )}

          {activeTab === AppTab.ROADMAP && (
            <RoadmapView 
              profile={profile} 
              quizResult={quizResult} 
              careerPaths={careerPaths}
              setCareerPaths={setCareerPaths}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
