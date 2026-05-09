export default function ExplanationCard({ explanation }) {
  // Render each paragraph separated by \n\n
  const paragraphs = explanation.split('\n\n').filter(Boolean);

  return (
    <div className="card border-l-4 border-l-brand-500 animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-xl flex-shrink-0">
          📖
        </div>
        <div>
          <div className="section-badge bg-brand-50 text-brand-600 mb-0.5">Explanation</div>
          <h3 className="text-lg font-bold text-slate-800">Easy Explanation</h3>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {paragraphs.map((para, i) => {
          // Handle bold headers like **Header:**
          const formatted = para.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
          return (
            <p
              key={i}
              className="text-slate-600 leading-relaxed text-sm md:text-base"
              dangerouslySetInnerHTML={{ __html: formatted }}
            />
          );
        })}
      </div>
    </div>
  );
}
