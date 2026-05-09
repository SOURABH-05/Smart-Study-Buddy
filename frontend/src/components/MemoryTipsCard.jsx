export default function MemoryTipsCard({ memoryTips }) {
  return (
    <div className="card border-l-4 border-l-amber-400 animate-slide-up animation-delay-300">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-xl flex-shrink-0">
          💡
        </div>
        <div>
          <div className="section-badge bg-amber-50 text-amber-600 mb-0.5">Remember This</div>
          <h3 className="text-lg font-bold text-slate-800">Memory Tips & Formulas</h3>
        </div>
      </div>

      {/* Tips list */}
      <div className="space-y-2.5">
        {memoryTips.map((tip, i) => (
          <div
            key={i}
            className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3"
          >
            <span className="text-base leading-snug flex-shrink-0 mt-0.5">
              {tip.split(' ')[0]}
            </span>
            <span className="text-slate-700 text-sm leading-relaxed">
              {tip.split(' ').slice(1).join(' ')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
