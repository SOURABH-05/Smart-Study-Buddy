import { useState } from 'react';

function QuizItem({ item, index }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="border border-slate-100 rounded-xl overflow-hidden">
      {/* Question row */}
      <button
        id={`quiz-question-${index}`}
        type="button"
        onClick={() => setRevealed(!revealed)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left
                   hover:bg-slate-50 transition-colors duration-150 group"
        aria-expanded={revealed}
        aria-controls={`quiz-answer-${index}`}
      >
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-100 text-violet-700 text-xs font-bold flex items-center justify-center mt-0.5">
            Q{index + 1}
          </span>
          <span className="text-slate-700 font-medium text-sm md:text-base text-left">
            {item.question}
          </span>
        </div>
        <svg
          className={`w-4 h-4 flex-shrink-0 text-slate-400 transition-transform duration-300 ${revealed ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Answer reveal */}
      <div
        id={`quiz-answer-${index}`}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          revealed ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
        }`}
        role="region"
        aria-labelledby={`quiz-question-${index}`}
      >
        <div className="px-4 pb-4 pt-2 bg-violet-50 border-t border-violet-100">
          <div className="flex items-start gap-2">
            <span className="text-violet-500 font-bold text-sm flex-shrink-0">✓</span>
            <p className="text-violet-800 text-sm leading-relaxed">{item.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QuizCard({ quiz }) {

  return (
    <div className="card border-l-4 border-l-violet-500 animate-slide-up animation-delay-200">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-xl flex-shrink-0">
            🧠
          </div>
          <div>
            <div className="section-badge bg-violet-50 text-violet-600 mb-0.5">Test Yourself</div>
            <h3 className="text-lg font-bold text-slate-800">Quick Quiz</h3>
          </div>
        </div>
        <span className="text-xs text-slate-400 font-medium">{quiz.length} questions • click to reveal</span>
      </div>

      {/* Quiz items */}
      <div className="space-y-3">
        {quiz.map((item, i) => (
          <QuizItem key={i} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
