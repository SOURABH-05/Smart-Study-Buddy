export default function KeyPointsCard({ keyPoints }) {
  return (
    <div className="card border-l-4 border-l-emerald-500 animate-slide-up animation-delay-100">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-xl flex-shrink-0">
          🎯
        </div>
        <div>
          <div className="section-badge bg-emerald-50 text-emerald-600 mb-0.5">Summary</div>
          <h3 className="text-lg font-bold text-slate-800">Key Points</h3>
        </div>
      </div>

      {/* Points list */}
      <ul className="space-y-3">
        {keyPoints.map((point, i) => (
          <li key={i} className="flex items-start gap-3">
            {/* Number badge */}
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center mt-0.5">
              {i + 1}
            </span>
            <span className="text-slate-600 text-sm md:text-base leading-relaxed">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
