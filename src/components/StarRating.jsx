export default function StarRating({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-charcoal-muted w-16">{label}</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`w-8 h-8 rounded text-sm font-medium transition-colors border ${
              n <= value
                ? 'bg-amber text-white border-amber'
                : 'bg-transparent text-charcoal-muted border-stone-200 hover:border-amber hover:text-amber'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      <span className="text-sm font-semibold text-charcoal w-4">{value || '—'}</span>
    </div>
  );
}
