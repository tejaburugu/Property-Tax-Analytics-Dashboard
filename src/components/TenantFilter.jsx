function TenantFilter({ label = 'Filter', options, value, onChange }) {
  return (
    <label className="flex w-full max-w-sm flex-col gap-3 rounded-3xl bg-slate-50 p-4 text-slate-700 shadow-soft dark:bg-slate-950 dark:text-slate-100">
      <span className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default TenantFilter;
