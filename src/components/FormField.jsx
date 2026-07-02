const inputCls = (error) =>
  `w-full rounded-[3px] border bg-panel px-4 py-3.5 font-sans text-[15px] text-heading transition-all duration-150 placeholder:text-dimmest ${
    error ? 'border-critical' : 'border-neon/30'
  }`

export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  rows,
}) {
  const props = {
    id: name,
    name,
    value,
    onChange,
    placeholder,
    className: inputCls(error),
    'aria-invalid': !!error,
  }
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-mono text-xs tracking-[2px] text-dim">
        {label}
      </label>
      {rows ? <textarea rows={rows} {...props} className={`${props.className} resize-y`} /> : <input type={type} {...props} />}
      {error && (
        <div className="font-mono text-[11px] tracking-[1px] text-critical">⚠ {error}</div>
      )}
    </div>
  )
}
