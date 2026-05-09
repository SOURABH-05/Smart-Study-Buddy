import Hero from './components/Hero';
import StudyForm from './components/StudyForm';
import ResultSection from './components/ResultSection';
import LoadingSkeleton from './components/LoadingSkeleton';
import EmptyState from './components/EmptyState';
import { useStudyBuddy } from './hooks/useStudyBuddy';

export default function App() {
  const {
    selectedClass, setSelectedClass,
    selectedSubject, setSelectedSubject,
    topic, setTopic,
    handleGenerate,
    handleReset,
    loading,
    result,
    error,
    isFormValid,
    SUBJECTS,
    CLASSES,
  } = useStudyBuddy();

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <Hero />

      {/* ── Main content ─────────────────────────────────────── */}
      <main className="main-content flex-1 max-w-3xl w-full mx-auto px-4 pb-16">
        {/* Form card (overlaps hero slightly) */}
        <StudyForm
          selectedClass={selectedClass} setSelectedClass={setSelectedClass}
          selectedSubject={selectedSubject} setSelectedSubject={setSelectedSubject}
          topic={topic} setTopic={setTopic}
          onGenerate={handleGenerate}
          loading={loading}
          isFormValid={isFormValid}
          error={error}
          CLASSES={CLASSES}
          SUBJECTS={SUBJECTS}
        />

        {/* ── Content area ─────────────────────────────────── */}
        <div className="mt-6">
          {loading && <LoadingSkeleton />}

          {!loading && result && (
            <ResultSection result={result} onReset={handleReset} />
          )}

          {!loading && !result && <EmptyState />}
        </div>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="bg-white border-t border-slate-100 py-6 px-4 text-center text-sm text-slate-400">
        <p>
          🎓 Smart Study Buddy — Built for students of Class 6–12 &nbsp;·&nbsp;
          <span className="text-brand-400 font-medium">Study smarter, not harder</span>
        </p>
      </footer>
    </div>
  );
}
