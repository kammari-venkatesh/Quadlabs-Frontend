export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-800 bg-black py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-white">Portfolio</p>
        <p className="text-sm text-zinc-500">
          © {year} — Built with React, TypeScript & Tailwind.
        </p>
      </div>
    </footer>
  )
}
