export default function FormField({ label, error, children, hint }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
      )}
      {children}
      {hint && !error && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function inputClass(error) {
  return `w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
    error
      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
      : 'border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100'
  }`;
}
