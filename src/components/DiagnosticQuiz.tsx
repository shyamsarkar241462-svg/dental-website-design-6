'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Smile,
  Sun,
} from 'lucide-react';
import { type QuizGoalOption, siteConfig } from '@/config/site';

const iconMap = {
  Smile,
  ShieldCheck,
  HeartHandshake,
  Sun,
};

export function DiagnosticQuiz() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedGoal, setSelectedGoal] = useState<QuizGoalOption | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<string | null>(null);
  const [selectedPref, setSelectedPref] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const progressRatio =
    step === 1 ? 0.33 : step === 2 ? 0.66 : 1;
  const progressPercent =
    step === 1 ? 33 : step === 2 ? 66 : 100;

  const handleSelectGoal = (goal: QuizGoalOption) => {
    setSelectedGoal(goal);
    setTimeout(() => {
      setStep(2);
    }, 180);
  };

  const handleSelectDuration = (duration: string) => {
    setSelectedDuration(duration);
    setTimeout(() => {
      setStep(3);
    }, 180);
  };

  const handleSelectPreference = (pref: string) => {
    setSelectedPref(pref);
    setTimeout(() => {
      setStep(4);
    }, 180);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const goalText = selectedGoal?.label ?? 'Dental Assessment';
    const durText = selectedDuration ?? 'Not specified';
    const prefText = selectedPref ?? 'Exact Cost & Timeline';
    const message = `Hi ${siteConfig.name}! I completed the 60-Sec Dental Assessment:\n• Goal: ${goalText}\n• Duration: ${durText}\n• Preference: ${prefText}\n• Name: ${name.trim() || 'Patient'}\n• WhatsApp: ${phone.trim() || 'Not provided'}\nPlease share my personalized protocol & cost estimate.`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const activeGoal = selectedGoal ?? siteConfig.quiz.goals[0];

  return (
    <div
      id="quiz-engine"
      className="shadow-quiz mx-auto max-w-3xl rounded-[28px] border-[1.5px] border-[rgba(59,31,94,0.12)] bg-surface p-6 md:p-10"
    >
      {/* Top Progress Bar */}
      <div className="mb-7">
        <div className="mb-2.5 flex items-center justify-between text-xs font-bold text-muted">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={() => {
                  setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : 1));
                }}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-lilac px-3 py-1 text-xs font-bold text-brand hover:bg-purple-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back
              </button>
            )}
            <span>
              {step < 4 ? `Step ${step} of 3` : 'Assessment Complete'}
            </span>
          </div>
          <span className="text-brand">{progressPercent}% Complete</span>
        </div>

        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-lilac"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Assessment progress: ${progressPercent}%`}
        >
          <div
            className="h-full w-full origin-left rounded-full bg-brand transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>
      </div>

      {/* Step 1: 2x2 Visual Option Cards */}
      {step === 1 && (
        <div>
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            1. What is your #1 dental goal right now?
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {siteConfig.quiz.goals.map((goal) => {
              const IconComp = iconMap[goal.icon];
              const isSelected = selectedGoal?.id === goal.id;
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => {
                    handleSelectGoal(goal);
                  }}
                  className={`flex min-h-[84px] items-start gap-3.5 rounded-2xl p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                    isSelected
                      ? 'border-2 border-brand bg-lilac'
                      : 'border-[1.5px] border-[rgba(59,31,94,0.12)] bg-surface hover:border-brand/50 hover:bg-lilac/40'
                  }`}
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lilac text-brand">
                    <IconComp className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[15px] font-semibold text-ink sm:text-base">
                      {goal.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {goal.sublabel}
                    </span>
                  </span>
                  {isSelected && (
                    <Check className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Severity / Timeline */}
      {step === 2 && (
        <div>
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            2. How long have you been dealing with this?
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {siteConfig.quiz.durations.map((duration) => {
              const isSelected = selectedDuration === duration;
              return (
                <button
                  key={duration}
                  type="button"
                  onClick={() => {
                    handleSelectDuration(duration);
                  }}
                  className={`flex min-h-[56px] items-center justify-between rounded-2xl px-5 py-3.5 text-left text-[15px] font-semibold text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:text-base ${
                    isSelected
                      ? 'border-2 border-brand bg-lilac'
                      : 'border-[1.5px] border-[rgba(59,31,94,0.12)] bg-surface hover:border-brand/50 hover:bg-lilac/40'
                  }`}
                >
                  <span>{duration}</span>
                  {isSelected && (
                    <Check className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Approach Preference */}
      {step === 3 && (
        <div>
          <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
            3. What kind of approach do you prefer?
          </h2>
          <div className="mt-6 space-y-3">
            {siteConfig.quiz.preferences.map((pref) => {
              const isSelected = selectedPref === pref;
              return (
                <button
                  key={pref}
                  type="button"
                  onClick={() => {
                    handleSelectPreference(pref);
                  }}
                  className={`flex min-h-[56px] w-full items-center justify-between rounded-2xl px-5 py-3.5 text-left text-[15px] font-semibold text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:text-base ${
                    isSelected
                      ? 'border-2 border-brand bg-lilac'
                      : 'border-[1.5px] border-[rgba(59,31,94,0.12)] bg-surface hover:border-brand/50 hover:bg-lilac/40'
                  }`}
                >
                  <span>{pref}</span>
                  {isSelected && (
                    <Check className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Instant Personalized Result + Lead Capture Gate */}
      {step === 4 && activeGoal && (
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            Your Recommended Protocol is Ready!
          </div>

          <div className="mt-4 rounded-2xl bg-lilac p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">
              PERSONALIZED MATCH • {selectedDuration ?? 'TAILORED PLAN'}
            </p>
            <h2 className="mt-1.5 font-serif text-xl font-semibold text-ink sm:text-2xl">
              {activeGoal.recommendedProtocol}
            </h2>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-ink">
              <span className="rounded-full bg-surface px-3 py-1">
                Timeline: {activeGoal.estimatedTimeline}
              </span>
              <span className="rounded-full bg-surface px-3 py-1">
                Est. Cost: {activeGoal.estimatedCost}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="quiz-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted"
                >
                  Your Name
                </label>
                <input
                  id="quiz-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                  placeholder="e.g. Meera Khandelwal"
                  className="min-h-[48px] w-full rounded-2xl border border-[rgba(59,31,94,0.2)] bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-brand focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="quiz-phone"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted"
                >
                  WhatsApp Number
                </label>
                <input
                  id="quiz-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                  }}
                  placeholder="e.g. 98290XXXXX"
                  className="min-h-[48px] w-full rounded-2xl border border-[rgba(59,31,94,0.2)] bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-brand focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-coral-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-base"
            >
              <span>Unlock Full Plan &amp; Cost on WhatsApp</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
