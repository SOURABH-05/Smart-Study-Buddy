import ExplanationCard from './ExplanationCard';
import KeyPointsCard from './KeyPointsCard';
import QuizCard from './QuizCard';
import MemoryTipsCard from './MemoryTipsCard';

export default function ResultSection({ result, onReset }) {
  return (
    <section id="results" className="mt-8" aria-label="Study material results">
      {/* Result header bar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Study Material Ready!
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {result.subject} · Class {result.class} ·{' '}
            <span className="font-medium text-brand-600 italic">"{result.topic}"</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary text-sm py-2 px-4 flex items-center gap-2"
            title="Print or save as PDF"
          >
            <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span className="hidden sm:inline">Print</span>
          </button>
          <button
            id="reset-btn"
            onClick={onReset}
            className="btn-secondary text-sm py-2 px-4 flex items-center gap-2"
          >
            <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Start Over
          </button>
        </div>
      </div>

      {/* Cards grid */}
      <div className="space-y-5 print:space-y-8">
        <ExplanationCard explanation={result.explanation} />
        <KeyPointsCard keyPoints={result.keyPoints} />
        <QuizCard quiz={result.quiz} />
        <MemoryTipsCard memoryTips={result.memoryTips} />
      </div>

      {/* Timestamp footer (hidden on print) */}
      <div className="mt-6 flex justify-center print:hidden">
        <p className="text-[10px] text-slate-300 uppercase tracking-widest font-medium">
          Generated on {new Date(result.generatedAt).toLocaleDateString()} at {new Date(result.generatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {/* Footer action */}
      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          className="btn-primary inline-flex items-center gap-2"
        >
          <span>📚</span>
          Study Another Topic
        </button>
      </div>
    </section>
  );
}
