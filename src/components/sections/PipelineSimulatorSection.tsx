import { useState } from 'react'

type NoteTab = 'sql' | 'zod' | 'nuttx'

const NOTES: Record<NoteTab, { tag: string; title: string; body: string; code: string }> = {
  sql: {
    tag: 'Alan Core Systems · Ledger Reconciliation',
    title: 'Cutting daily settlement from 40 minutes to under 10',
    body: 'Replacing per-shop sequential scans across double-entry journal rows with a covering composite B-tree index and a single-pass GROUP BY ROLLUP query across 5 pilot businesses.',
    code: `CREATE INDEX CONCURRENTLY idx_ledger_shop_date
  ON ledger_entries (shop_id, posting_date, account_code)
  INCLUDE (debit_paise, credit_paise, gst_rate_bps);

SELECT shop_id, account_code,
  SUM(debit_paise - credit_paise) AS net_balance,
  SUM(gst_tax_paise)              AS total_gst
FROM ledger_entries
WHERE posting_date >= CURRENT_DATE - INTERVAL '1 day'
GROUP BY ROLLUP (shop_id, account_code);`,
  },
  zod: {
    tag: 'ServiceDock & Alan Core · AI Extraction',
    title: 'Schema-validated catalog & supplier bill ingestion',
    body: 'Uploaded PDFs and images pass a strict 10 MB + MIME guardrail, extract structured JSON via Gemini, and validate against Zod schemas and idempotency keys before committing one PostgreSQL transaction.',
    code: `assertMime(file.mimetype, ['application/pdf', 'image/png']);
assertSize(file.size, 10 * 1024 * 1024);

const rawJson = await gemini.extractCatalog(file.buffer);
const parsed = CatalogSchema.parse(rawJson);

await prisma.$transaction(async (tx) => {
  await tx.idempotencyLock.create({ data: { key } });
  await tx.catalogItem.createMany({ data: parsed.items });
});`,
  },
  nuttx: {
    tag: 'Apache NuttX RTOS · POSIX Libc in C',
    title: 'Eliminating quadratic rescanning & buffer overruns',
    body: 'In apache/nuttx#22961, advancing the bitmap search cursor directly past the failing set bit eliminates redundant region scans in the RTOS libc allocator.',
    code: `/* libs/libc/misc/lib_bitmap.c (apache/nuttx#22961) */
@@ -142,7 +142,8 @@ size_t bitmap_find_free_region(...)
-  /* Previously restarted scan at i + 1 on failure */
-  i++;
+  /* Advance directly past set bit at j */
+  i = j + 1;`,
  },
}

export function PipelineSimulatorSection() {
  const [tab, setTab] = useState<NoteTab>('sql')
  const [indexed, setIndexed] = useState(true)
  const note = NOTES[tab]

  return (
    <section id="simulator" className="scroll-mt-20 border-t border-paper-200 py-16 sm:py-24">
      <div className="page-wrap">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="section-kicker">Engineering Notes</div>
            <h2 className="mt-1 text-2xl font-semibold text-ink-950 sm:text-3xl">Under the hood</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['sql', 'PostgreSQL B-Tree Rollup'],
                ['zod', 'AI + Zod Ingestion Gate'],
                ['nuttx', 'Apache NuttX C Patch'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  tab === id ? 'bg-ink-950 text-paper-50' : 'border border-paper-200 bg-white text-ink-500 hover:text-ink-950'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="surface-card grid gap-8 overflow-hidden p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <span className="font-mono text-xs text-sage-700">{note.tag}</span>
            <h3 className="mt-1.5 text-lg font-semibold text-ink-950">{note.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">{note.body}</p>

            {tab === 'sql' && (
              <div className="mt-5">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIndexed(true)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs ${indexed ? 'bg-sage-100 text-sage-700 font-medium' : 'bg-paper-100 text-ink-500'}`}
                  >
                    Composite B-Tree (&lt;10m)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndexed(false)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs ${!indexed ? 'bg-paper-200 text-ink-950 font-medium' : 'bg-paper-100 text-ink-500'}`}
                  >
                    Sequential Scan (40m)
                  </button>
                </div>
                <div className="mt-3 rounded-xl border border-paper-200 bg-paper-50 p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs text-ink-500">Benchmark Duration</span>
                    <span className="font-serif text-2xl font-medium text-ink-950">{indexed ? '8m 40s' : '40m 15s'}</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-paper-200">
                    <div className="h-full rounded-full bg-sage-600 transition-all duration-300" style={{ width: indexed ? '22%' : '96%' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <pre className="overflow-x-auto rounded-2xl border border-paper-200 bg-paper-50 p-5 font-mono text-xs leading-relaxed text-ink-800">
            {note.code}
          </pre>
        </div>
      </div>
    </section>
  )
}
