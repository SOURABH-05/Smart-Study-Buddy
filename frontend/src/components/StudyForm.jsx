export default function StudyForm({
  selectedClass, setSelectedClass,
  selectedSubject, setSelectedSubject,
  topic, setTopic,
  onGenerate,
  loading,
  isFormValid,
  error,
  CLASSES,
  SUBJECTS,
}) {
  function handleKeyDown(e) {
    if (e.key === 'Enter' && e.ctrlKey && isFormValid && !loading) {
      onGenerate();
    }
  }

  return (
    <section
      id="study-form"
      className="card max-w-3xl mx-auto -mt-8 relative z-10 shadow-lg"
      aria-label="Study material generator form"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800 mb-1">Generate Study Material</h2>
        <p className="text-sm text-slate-500">Fill in the details below and we'll prepare everything for you.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        {/* Class selector */}
        <div>
          <label htmlFor="class-select" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Select Class <span className="text-red-400">*</span>
          </label>
          <select
            id="class-select"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="input-field"
            disabled={loading}
          >
            <option value="">Choose your class...</option>
            {CLASSES.map((cls) => (
              <option key={cls} value={cls}>Class {cls}</option>
            ))}
          </select>
        </div>

        {/* Subject selector */}
        <div>
          <label htmlFor="subject-select" className="block text-sm font-semibold text-slate-700 mb-1.5">
            Select Subject <span className="text-red-400">*</span>
          </label>
          <select
            id="subject-select"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="input-field"
            disabled={loading}
          >
            <option value="">Choose a subject...</option>
            {SUBJECTS.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Topic input */}
      <div className="mb-5">
        <label htmlFor="topic-input" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Topic, Chapter or Question <span className="text-red-400">*</span>
        </label>
        <textarea
          id="topic-input"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. Photosynthesis, Pythagoras Theorem, Newton's Laws of Motion, What is DNA?"
          rows={3}
          maxLength={300}
          className="input-field resize-none"
          disabled={loading}
        />
        <div className="flex justify-between mt-1">
          <p className="text-xs text-slate-400">Tip: Press Ctrl+Enter to generate quickly</p>
          <p className={`text-xs ${topic.length > 250 ? 'text-amber-500' : 'text-slate-400'}`}>
            {topic.length}/300
          </p>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl"
        >
          <span className="flex-shrink-0 text-base">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* Generate button */}
      <button
        id="generate-btn"
        onClick={onGenerate}
        disabled={!isFormValid || loading}
        className="btn-primary w-full flex items-center justify-center gap-3 text-base"
      >
        {loading ? (
          <>
            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Generating Study Material...
          </>
        ) : (
          <>
            <span>✨</span>
            Generate Study Material
          </>
        )}
      </button>

      {/* Validation hint */}
      {!isFormValid && !loading && (
        <p className="text-center text-xs text-slate-400 mt-2">
          Please fill in all three fields to continue.
        </p>
      )}
    </section>
  );
}
