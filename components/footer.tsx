export function Footer({ data }: { data: { name: string } }) {
  return <footer className="border-t border-white/8 px-6 py-8 text-sm text-[var(--text-muted)]"><div className="shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} {data.name}</p><p>Engineering intelligence. Developing people.</p></div></footer>;
}
