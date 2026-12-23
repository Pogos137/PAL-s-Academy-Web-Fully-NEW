/** Checkboxes drawn as buttons, for picking any number of options. */
export default function Choices({ name, options }: { name: string; options: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o} className="relative cursor-pointer">
          <input type="checkbox" name={name} value={o} className="peer sr-only" />
          <span className="inline-flex min-h-[2.75rem] items-center rounded-[3px] border border-ink-400 bg-ivory px-3.5 text-base transition-colors hover:border-ink-800 peer-checked:border-ink-800 peer-checked:bg-ink-800 peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay-600">
            {o}
          </span>
        </label>
      ))}
    </div>
  );
}
