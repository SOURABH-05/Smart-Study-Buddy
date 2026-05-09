export default function Hero() {
  return (
    <div className="hero-section relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-purple-800 text-white">
      {/* Decorative blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-500 opacity-20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-400 opacity-20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm font-medium mb-6">
          <span className="text-lg">🎓</span>
          <span>For Students · Class 6 to 12</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 leading-tight">
          Your Smart
          <span className="block text-yellow-300">Study Buddy</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto mb-8 leading-relaxed">
          Enter any topic, question, or chapter — get instant explanations,
          key points, a mini quiz, and memory tricks to ace your exams.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 text-sm">
          {[
            { icon: '📖', label: 'Clear Explanations' },
            { icon: '🎯', label: 'Key Point Summaries' },
            { icon: '🧠', label: 'Revision Quizzes' },
            { icon: '💡', label: 'Memory Tips' },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2"
            >
              <span>{icon}</span>
              <span className="font-medium">{label}</span>
            </div>
          ))}
        </div>

        {/* Scroll arrow */}
        <div className="mt-12 flex justify-center">
          <a
            href="#study-form"
            className="flex flex-col items-center gap-1 text-indigo-200 hover:text-white transition-colors group"
            aria-label="Scroll to study form"
          >
            <span className="text-xs font-medium uppercase tracking-widest">Get Started</span>
            <svg
              className="w-5 h-5 animate-bounce mt-1 group-hover:text-yellow-300 transition-colors"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
