export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="bg-emerald-800 py-10 text-center sm:py-14">
      <h1 className="text-3xl font-extrabold text-white sm:text-5xl">{title}</h1>
      <div className="mx-auto mt-4 h-1 w-20 rounded bg-amber-400" />
      {subtitle && <p className="mx-auto mt-4 max-w-2xl px-4 text-emerald-100 sm:px-6">{subtitle}</p>}
    </div>
  )
}