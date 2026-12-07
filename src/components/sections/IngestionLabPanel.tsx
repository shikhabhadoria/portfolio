import { motion } from 'framer-motion'
import { CheckCircle2, Play, ShieldAlert } from 'lucide-react'

export function IngestionLabPanel({
  payloadType,
  activeStep,
  onRun,
}: {
  payloadType: 'valid' | 'malformed'
  activeStep: number
  onRun: (t: 'valid' | 'malformed') => void
}) {
  const steps = [
    {
      title: '01. MIME & 10 MB Guardrail',
      spec: 'application/pdf · 2.4 MB <= 10 MB Cap',
      status: 'pass',
    },
    {
      title: '02. Gemini Multimodal Extraction',
      spec: 'Extracts supplier line items, HSN/GST & SKU variants into JSON',
      status: 'pass',
    },
    {
      title: '03. Zod Strict Schema Gate',
      spec:
        payloadType === 'valid'
          ? 'z.object({ invoiceId, gstRate, lineItems }).safeParse() → VALID'
          : 'ZodError: lineItems[1].unitPrice expected positive number, received "-420"',
      status: payloadType === 'valid' ? 'pass' : 'fail',
    },
    {
      title: '04. Idempotency & ACID Bulk Write',
      spec:
        payloadType === 'valid'
          ? 'SHA-256 idempotency_key locked → 1 ACID transaction committed to PostgreSQL'
          : 'ABORTED BEFORE DB CONNECTION · Zero partial stock writes',
      status: payloadType === 'valid' ? 'pass' : 'blocked',
    },
  ]

  return (
    <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-amber-300">
            PIPELINE: SERVICEDOCK & ALAN CORE AI INGESTION
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onRun('valid')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs ${
                payloadType === 'valid'
                  ? 'border border-jade-500/40 bg-jade-500/20 text-jade-300'
                  : 'bg-obsidian-800 text-sand-400'
              }`}
            >
              <Play className="h-3 w-3" />
              Valid Supplier Bill
            </button>
            <button
              type="button"
              onClick={() => onRun('malformed')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs ${
                payloadType === 'malformed'
                  ? 'border border-rose-400/40 bg-rose-400/20 text-rose-300'
                  : 'bg-obsidian-800 text-sand-400'
              }`}
            >
              <ShieldAlert className="h-3 w-3" />
              Inject Invalid Schema
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {steps.map((s, idx) => {
            const visible = idx <= activeStep
            const isFail = s.status === 'fail'
            const isBlocked = s.status === 'blocked'
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: visible ? 1 : 0.35 }}
                className={`rounded-2xl border p-4 ${
                  isFail
                    ? 'border-rose-400/50 bg-rose-400/10'
                    : isBlocked
                      ? 'border-obsidian-600 bg-obsidian-900/50'
                      : 'border-jade-500/30 bg-obsidian-900/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-sand-50">{s.title}</span>
                  {isFail ? (
                    <span className="font-mono text-xs text-rose-400">REJECTED (422)</span>
                  ) : isBlocked ? (
                    <span className="font-mono text-xs text-sand-500">SKIPPED</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-jade-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> VERIFIED
                    </span>
                  )}
                </div>
                <p className="mt-1 font-mono text-xs text-sand-300">{s.spec}</p>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-obsidian-700 bg-obsidian-950 p-5 font-mono text-xs">
        <div className="mb-3 flex items-center justify-between border-b border-obsidian-800 pb-2 text-sand-400">
          <span>server/pipelines/ingestCatalog.ts</span>
          <span className="text-amber-400">Zod + Prisma ACID</span>
        </div>
        <pre className="overflow-x-auto leading-relaxed text-sand-200">
          {payloadType === 'valid'
            ? `assertMime(file.mimetype, ['application/pdf', 'image/png']);
assertSize(file.size, 10 * 1024 * 1024);

const raw = await gemini.extractCatalog(file.buffer);
const parsed = CatalogSchema.parse(raw);

await prisma.$transaction(async (tx) => {
  await tx.idempotencyLock.create({ data: { key } });
  await tx.catalogItem.createMany({ data: parsed.items });
});
// STATUS: 201 CREATED (38 SKU items committed)`
            : `const result = CatalogSchema.safeParse(raw);
if (!result.success) {
  throw new SchemaValidationError(422, {
    path: ['lineItems', 1, 'unitPrice'],
    message: 'Expected positive currency amount',
    dbMutationExecuted: false, // Zero dirty writes
  });
}`}
        </pre>
      </div>
    </div>
  )
}
