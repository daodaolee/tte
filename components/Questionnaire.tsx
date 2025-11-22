import React, { useState } from 'react';
import { TranslationKey, QuizData, Language } from '../types';
import { generateSkinConsultation } from '../services/geminiService';
import { Loader2, CheckCircle2, Sparkles } from 'lucide-react';

interface QuestionnaireProps {
  t: (key: TranslationKey) => string;
  lang: Language;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({ t, lang }) => {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<QuizData>({
    skinType: '',
    concerns: [],
    ageRange: ''
  });

  const handleSelect = (field: keyof QuizData, value: string) => {
    if (field === 'concerns') {
      setFormData(prev => {
        const current = prev.concerns;
        if (current.includes(value)) {
          return { ...prev, concerns: current.filter(c => c !== value) };
        }
        return { ...prev, concerns: [...current, value] };
      });
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const aiResponse = await generateSkinConsultation(formData, lang);
    setResult(aiResponse);
    setLoading(false);
  };

  // Configuration for steps
  const steps = [
    {
      key: 'skinType',
      question: t('skin_type_q'),
      options: ['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'],
      multi: false
    },
    {
      key: 'concerns',
      question: t('skin_concern_q'),
      options: ['Acne', 'Aging', 'Pigmentation', 'Dullness', 'Redness'],
      multi: true
    },
    {
      key: 'ageRange',
      question: t('age_range_q'),
      options: ['18-24', '25-34', '35-44', '45-54', '55+'],
      multi: false
    }
  ];

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-brand-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
          <Sparkles className="w-16 h-16 text-brand-500 relative z-10 animate-spin-slow" />
        </div>
        <h3 className="mt-8 text-2xl font-serif font-medium text-stone-800">{t('quiz_analyzing')}</h3>
        <p className="text-stone-500 mt-2 max-w-md">Connecting to Gemini AI to process your unique profile...</p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 animate-[fadeIn_0.5s_ease-out]">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-100">
          <div className="bg-gradient-to-r from-brand-50 to-white p-8 border-b border-brand-50">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="text-brand-600 w-6 h-6" />
              <h2 className="text-2xl font-serif font-bold text-stone-900">{t('rec_title')}</h2>
            </div>
            <p className="text-stone-600">{t('quiz_result_title')}</p>
          </div>
          <div className="p-8">
            <div className="prose prose-stone max-w-none">
              {result.split('\n').map((para, i) => (
                <p key={i} className="mb-4 text-stone-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            <button 
              onClick={() => { setResult(null); setStep(0); setFormData({ skinType: '', concerns: [], ageRange: ''}) }}
              className="mt-8 text-brand-600 hover:text-brand-800 font-medium underline decoration-brand-300 hover:decoration-brand-500 underline-offset-4"
            >
              Start New Consultation
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step >= steps.length) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center animate-[fadeIn_0.5s_ease-out]">
        <h2 className="font-serif text-3xl mb-6">{t('quiz_submit')}?</h2>
        <p className="text-stone-600 mb-8">{t('quiz_intro')}</p>
        <button
          onClick={handleSubmit}
          className="w-full bg-stone-900 text-white py-4 rounded-full text-lg font-medium hover:bg-stone-800 transition-colors shadow-lg"
        >
          {t('quiz_submit')}
        </button>
        <button 
          onClick={() => setStep(steps.length - 1)}
          className="mt-4 text-stone-500 hover:text-stone-800"
        >
          Back
        </button>
      </div>
    );
  }

  const currentStep = steps[step];
  const isNextDisabled = currentStep.key === 'concerns' 
    ? formData.concerns.length === 0 
    : !formData[currentStep.key as keyof QuizData];

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 min-h-[70vh] flex flex-col">
      <div className="w-full h-1 bg-stone-100 mb-12 rounded-full overflow-hidden">
        <div 
          className="h-full bg-brand-500 transition-all duration-500 ease-out"
          style={{ width: `${((step + 1) / (steps.length + 1)) * 100}%` }}
        />
      </div>

      <div className="flex-grow animate-[fadeIn_0.3s_ease-out]">
        <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-8 text-center">
          {currentStep.question}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentStep.options.map((option) => {
            const isSelected = currentStep.key === 'concerns'
              ? formData.concerns.includes(option)
              : formData[currentStep.key as keyof QuizData] === option;

            return (
              <button
                key={option}
                onClick={() => handleSelect(currentStep.key as keyof QuizData, option)}
                className={`
                  p-4 rounded-xl border-2 text-left transition-all duration-200 flex justify-between items-center
                  ${isSelected 
                    ? 'border-brand-500 bg-brand-50 text-brand-900 shadow-sm' 
                    : 'border-stone-100 bg-white text-stone-600 hover:border-brand-200 hover:bg-stone-50'}
                `}
              >
                <span className="font-medium">{option}</span>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-brand-500" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between mt-12 pt-6 border-t border-stone-100">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className={`px-6 py-2 text-stone-500 font-medium transition-colors ${step === 0 ? 'opacity-0 pointer-events-none' : 'hover:text-stone-900'}`}
        >
          Back
        </button>
        <button
          onClick={() => setStep(step + 1)}
          disabled={isNextDisabled}
          className={`
            px-8 py-3 rounded-full font-medium transition-all duration-200
            ${isNextDisabled 
              ? 'bg-stone-200 text-stone-400 cursor-not-allowed' 
              : 'bg-stone-900 text-white hover:bg-brand-600 shadow-md'}
          `}
        >
          Next
        </button>
      </div>
    </div>
  );
};