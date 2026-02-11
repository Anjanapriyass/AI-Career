
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, QuizQuestion, CareerPath } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAptitudeQuiz = async (profile: UserProfile): Promise<QuizQuestion[]> => {
  const prompt = `Generate a 5-question aptitude and skill assessment quiz for a user with the following profile:
    Major: ${profile.major}
    Skills: ${profile.skills.join(', ')}
    Interests: ${profile.interests.join(', ')}
    Education: ${profile.education}

    Ensure questions vary in difficulty and cover technical skills, logical reasoning, and domain knowledge related to their background.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.INTEGER },
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Array of 4 possible answers"
            },
            correctAnswer: { type: Type.INTEGER, description: "Index (0-3) of the correct answer" },
            explanation: { type: Type.STRING }
          },
          required: ["id", "question", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};

export const analyzeCareerPotential = async (profile: UserProfile, quizResults: string): Promise<CareerPath[]> => {
  const prompt = `Based on the user's profile and recent aptitude quiz results, suggest 3 highly relevant career paths. 
    Profile: ${JSON.stringify(profile)}
    Quiz Performance Summary: ${quizResults}

    For each career path, provide a match percentage, a brief description, a high-level roadmap, and missing skills.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            matchScore: { type: Type.INTEGER },
            description: { type: Type.STRING },
            roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phase: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  tasks: { type: Type.ARRAY, items: { type: Type.STRING } },
                  resources: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        url: { type: Type.STRING }
                      }
                    }
                  }
                }
              }
            },
            skillsToAcquire: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    }
  });

  return JSON.parse(response.text);
};

export const analyzeResumeMatch = async (resumeText: string, jobDescription: string) => {
  const prompt = `Analyze the match between this resume and job description.
    Resume: ${resumeText}
    JD: ${jobDescription}
    
    Provide a match score (0-100), key strengths, missing keywords/skills, and specific improvement suggestions.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });

  return JSON.parse(response.text);
};
