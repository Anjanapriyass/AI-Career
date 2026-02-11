
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Save, User, GraduationCap, Laptop, Sparkles } from 'lucide-react';

interface ProfileViewProps {
  initialProfile: UserProfile | null;
  onSave: (profile: UserProfile) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ initialProfile, onSave }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile || {
    name: '',
    education: 'Bachelor\'s Degree',
    major: '',
    interests: [],
    skills: [],
    experience: ''
  });

  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');

  const addSkill = () => {
    if (skillInput && !profile.skills.includes(skillInput)) {
      setProfile({ ...profile, skills: [...profile.skills, skillInput] });
      setSkillInput('');
    }
  };

  const addInterest = () => {
    if (interestInput && !profile.interests.includes(interestInput)) {
      setProfile({ ...profile, interests: [...profile.interests, interestInput] });
      setInterestInput('');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="border-b pb-4">
        <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <User className="text-indigo-600" /> Professional Profile
        </h2>
        <p className="text-slate-500 mt-1">Tell us about your background so the AI can tailor your experience.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
              <GraduationCap size={18} /> Education & Major
            </h3>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
              <input 
                type="text" 
                value={profile.name}
                onChange={e => setProfile({...profile, name: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Highest Qualification</label>
              <select 
                value={profile.education}
                onChange={e => setProfile({...profile, education: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option>High School</option>
                <option>Associate's Degree</option>
                <option>Bachelor's Degree</option>
                <option>Master's Degree</option>
                <option>Doctorate</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Major / Field of Study</label>
              <input 
                type="text" 
                value={profile.major}
                onChange={e => setProfile({...profile, major: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Computer Science, Business, etc."
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
              <Laptop size={18} /> Experience Summary
            </h3>
            <textarea 
              value={profile.experience}
              onChange={e => setProfile({...profile, experience: e.target.value})}
              className="w-full px-4 py-2 bg-slate-50 border rounded-lg h-32 resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Tell us about your work history or key projects..."
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-500" /> Skills & Interests
            </h3>
            
            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-600">Technical Skills</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && addSkill()}
                  className="flex-1 px-4 py-2 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. Python, SQL"
                />
                <button onClick={addSkill} className="bg-indigo-600 text-white px-4 rounded-lg">Add</button>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {profile.skills.map(s => (
                  <span key={s} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full flex items-center gap-1">
                    {s}
                    <button onClick={() => setProfile({...profile, skills: profile.skills.filter(i => i !== s)})} className="hover:text-red-500">×</button>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <label className="block text-sm font-medium text-slate-600">Interests</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={interestInput}
                  onChange={e => setInterestInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && addInterest()}
                  className="flex-1 px-4 py-2 bg-slate-50 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. Data Analysis, UI Design"
                />
                <button onClick={addInterest} className="bg-violet-600 text-white px-4 rounded-lg">Add</button>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {profile.interests.map(i => (
                  <span key={i} className="px-3 py-1 bg-violet-50 text-violet-700 text-xs font-semibold rounded-full flex items-center gap-1">
                    {i}
                    <button onClick={() => setProfile({...profile, interests: profile.interests.filter(item => item !== i)})} className="hover:text-red-500">×</button>
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => onSave(profile)}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors shadow-lg"
          >
            <Save size={20} />
            Analyze Profile & Start Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
