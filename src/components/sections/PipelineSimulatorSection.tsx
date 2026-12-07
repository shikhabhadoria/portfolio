import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Database, Sparkles, Terminal } from 'lucide-react'
import { IngestionLabPanel } from './IngestionLabPanel'

type LabMode = 'ingestion' | 'btree' | 'nuttx'

export function PipelineSimulatorSection() {
  const [mode, setMode] = useState<LabMode>('ingestion')
  const [payloadType, setPayloadType] = useState<'valid' | 'malformed'>('valid')
  const [activeStep, setActiveStep] = useState<number>(4)
  const [sqlIndexed, setSqlIndexed] = useState<boolean>(true)

  function runSimulation(type: 'valid' | 'malformed') {
    setPayloadType(type)
    setActiveStep(0)
    setTimeout(() => setActiveStep(1), 140)
    setTimeout(() => setActiveStep(2), 280)
    setTimeout(() => setActiveStep(4), 420)
  }

  return (
    <section id="simulator" className="scroll-mt-20 py-16 sm:py-20">
      <div className="shell-container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="telemetry-tag mb-2">
              <Terminal className="h-3.5 w-3.5 text-amber-400" />
              <span>02 // INTERACTIVE ARCHITECTURE WORKBENCH</span>
            </div>
            <h2 className="text-3xl font-bold text-sand-50 sm:text-4xl">Live System Simulator</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['ingestion', 'AI Ingestion Gate', Sparkles],
                ['btree', 'SQL Rollup Benchmark', Database],
                ['nuttx', 'NuttX POSIX C Patch', Cpu],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`cursor-pointer rounded-xl px-4 py-2 font-mono text-xs ${
                  mode === id ? 'border border-amber-400 bg-amber-500/20 text-amber-200' : 'border border-obsidian-700 bg-obsidian-900 text-sand-400'
                }`}
              >
                <Icon className="mr-1.5 inline h-3.5 w-3.5 text-amber-400" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="foundry-panel rounded-3xl p-6 sm:p-8">
          {mode === 'ingestion' && (
            <IngestionLabPanel payloadType={payloadType} activeStep={activeStep} onRun={runSimulation} />
          )}

          {mode === 'btree' && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-jade-300">ALAN CORE LEDGER RECONCILIATION</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setSqlIndexed(false)} className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs ${!sqlIndexed ? 'bg-rose-400/20 text-rose-200' : 'bg-obsidian-800 text-sand-400'}`}>
                      Seq Scan (40m)
                    </button>
                    <button type="button" onClick={() => setSqlIndexed(true)} className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs ${sqlIndexed ? 'bg-jade-500/20 text-jade-200' : 'bg-obsidian-800 text-sand-400'}`}>
                      B-Tree + Rollup (&lt;10m)
                    </button>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl border border-obsidian-700 bg-obsidian-900 p-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs text-sand-400">5 PILOT BUSINESSES</span>
                    <span className={`font-display text-2xl font-bold ${sqlIndexed ? 'text-jade-400' : 'text-rose-400'}`}>
                      {sqlIndexed ? '8m 40s (<10 min)' : '40m 15s'}
                    </span>
                  </div>
                  <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-obsidian-950">
                    <motion.div initial={false} animate={{ width: sqlIndexed ? '21%' : '96%' }} className={`h-full rounded-full ${sqlIndexed ? 'bg-jade-400' : 'bg-rose-400'}`} />
                  </div>
                </div>
              </div>
              <pre className="overflow-x-auto rounded-2xl border border-obsidian-700 bg-obsidian-950 p-4 font-mono text-xs text-sand-200">
                {`CREATE INDEX CONCURRENTLY idx_ledger_shop_date
  ON ledger_entries (shop_id, posting_date, account_code);

SELECT shop_id, account_code,
  SUM(debit_paise - credit_paise) AS net_balance,
  SUM(gst_tax_paise)              AS total_gst
FROM ledger_entries
GROUP BY ROLLUP (shop_id, account_code);`}
              </pre>
            </div>
          )}

          {mode === 'nuttx' && (
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <span className="font-mono text-xs text-rose-400">APACHE NUTTX RTOS // MERGED C PATCHES</span>
                <h3 className="mt-2 text-xl font-bold text-sand-50">Zero-Overflow POSIX Libc & Network Fast Path</h3>
                <p className="mt-2 text-sm text-sand-300">
                  11+ CV / 29+ live merged PRs in <code className="text-amber-300">apache/nuttx</code> fixing lockless ipfilter fast paths, procfs memory safety, and POSIX libc bounds.
                </p>
              </div>
              <pre className="overflow-x-auto rounded-2xl border border-obsidian-700 bg-obsidian-950 p-4 font-mono text-xs text-sand-200">
                {`/* libs/libc/misc/lib_bitmap.c (apache/nuttx#22961) */
@@ -142,7 +142,8 @@ size_t bitmap_find_free_region(...)
-  i++;
+  i = j + 1; /* Advance past set bit at j */`}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
