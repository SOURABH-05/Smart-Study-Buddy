export default function EmptyState() {
  return (
    <div className="text-center py-16 px-6 animate-fade-in">
      {/* Illustration */}
      <div className="text-8xl mb-6 select-none">📚</div>

      <h2 className="text-2xl font-bold text-slate-700 mb-3">
        Ready to Start Learning?
      </h2>
      <p className="text-slate-500 max-w-md mx-auto leading-relaxed mb-8">
        Select your class and subject above, then type in any topic, chapter name,
        or question — we'll break it down into an easy explanation, key points,
        a quiz, and memory tips.
      </p>

      {/* Example queries */}
      <div className="flex flex-wrap justify-center gap-2">
        {[
          '⚡ Photosynthesis',
          '📐 Pythagoras Theorem',
          "🏛️ India's Independence",
          '🧪 Acids and Bases',
          '📝 Parts of Speech',
          '🌍 Indian Monsoon',
        ].map((example) => (
          <span
            key={example}
            className="bg-brand-50 text-brand-700 border border-brand-100 text-sm px-4 py-2 rounded-full font-medium"
          >
            {example}
          </span>
        ))}
      </div>
    </div>
  );
}
