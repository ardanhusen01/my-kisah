import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-canvas">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="font-serif text-lg font-medium text-ink">My Kisah</p>
          <p className="type-meta text-ink-secondary">
            [Rentang Waktu 1 Tahun]
          </p>
        </div>

        <p className="type-meta text-ink-secondary">
          Wave 1 · Fondasi Editorial &amp; Karakter
        </p>

        <a
          href="#top"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-hover"
        >
          <span>Kembali ke Atas</span>
          <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
        </a>
      </div>
    </footer>
  )
}
