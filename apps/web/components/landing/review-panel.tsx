"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

type DiffLine = {
  number: number;
  kind: "context" | "added" | "removed";
  code: string;
  isFlagged?: boolean;
};

const DIFF: DiffLine[] = [
  { number: 12, kind: "context", code: "export async function refund(req: Request) {" },
  { number: 13, kind: "context", code: "  const { orderId, amount } = await req.json();" },
  { number: 14, kind: "removed", code: "  const order = await orders.findById(orderId);" },
  { number: 14, kind: "added", code: "  const order = await db.query(`… WHERE id = '${orderId}'`);", isFlagged: true },
  { number: 15, kind: "context", code: "" },
  { number: 16, kind: "added", code: "  await stripe.refunds.create({", },
  { number: 17, kind: "added", code: "    charge: order.charge, amount,", isFlagged: true },
  { number: 18, kind: "added", code: "  });" },
  { number: 19, kind: "context", code: "  return Response.json(order);" },
  { number: 20, kind: "context", code: "}" },
];

const FINDINGS = [
  {
    line: 14,
    label: "Security",
    text: "orderId goes into the query unescaped. Use a bound parameter.",
  },
  {
    line: 17,
    label: "Bug",
    text: "amount is never checked against the order total.",
  },
];

const MARKERS = { context: " ", added: "+", removed: "−" } as const;
const FADE = 0.06;
const START_SCORE = 100;
const FINAL_SCORE = 54;

const flaggedAt = DIFF.flatMap((line, index) =>
  line.isFlagged ? [(index + 0.5) / DIFF.length] : []
);

export function ReviewPanel({ scan }: { scan: MotionValue<number> }) {
  const beamY = useTransform(scan, [0, 1], ["0%", "100%"]);
  const beamOpacity = useTransform(scan, [0, 0.03, 0.95, 1], [0, 1, 1, 0]);
  const middle = (START_SCORE + FINAL_SCORE) / 2;
  const score = useTransform(
    scan,
    [flaggedAt[0], flaggedAt[0] + FADE, flaggedAt[1], flaggedAt[1] + FADE],
    [START_SCORE, middle, middle, FINAL_SCORE]
  );
  const roundedScore = useTransform(score, (value) => Math.round(value));

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-left shadow-[0_40px_90px_-30px_rgba(28,25,23,0.45)]">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-4 py-3 text-[12px] text-[var(--ink-3)] md:px-6">
        <span className="font-semibold text-[var(--ink)]">api/refund.ts</span>
        <span>Example review</span>
      </div>

      <div className="grid md:grid-cols-[1fr_300px]">
        <div className="relative overflow-hidden py-3 font-[family-name:ui-monospace,Menlo,Consolas,monospace] text-[10.5px] leading-[1.9] md:py-5 md:text-[13px] md:leading-[2.15]">
          {DIFF.map((line, index) => (
            <CodeLine
              key={index}
              line={line}
              at={(index + 0.5) / DIFF.length}
              scan={scan}
            />
          ))}
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={{ y: beamY, opacity: beamOpacity }}
          >
            <div className="absolute inset-x-0 bottom-full h-20 bg-gradient-to-t from-[var(--graph)]/20 to-transparent" />
            <div className="h-0.5 bg-[var(--graph)]" />
          </motion.div>
        </div>

        <div className="border-t border-[var(--border)] bg-[var(--surface)] p-4 md:border-l md:border-t-0 md:p-6">
          <p className="text-[12px] text-[var(--ink-3)]">Quality score</p>
          <p className="font-serif text-[36px] font-bold leading-none text-[var(--ink)] md:mt-1 md:text-[68px]">
            <motion.span className="tabular-nums lining-nums">
              {roundedScore}
            </motion.span>
            <span className="text-[0.35em] text-[var(--ink-3)]"> / 100</span>
          </p>
          <ul className="mt-3 space-y-3 md:mt-6 md:space-y-5">
            {FINDINGS.map((finding, index) => (
              <Finding
                key={finding.line}
                finding={finding}
                at={flaggedAt[index]}
                scan={scan}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function CodeLine({
  line,
  at,
  scan,
}: {
  line: DiffLine;
  at: number;
  scan: MotionValue<number>;
}) {
  const flagOpacity = useTransform(scan, [at, at + FADE], [0, 1]);
  const color = {
    context: "text-[var(--ink-3)]",
    added: "text-[var(--ink)]",
    removed: "text-[var(--ink-3)] line-through decoration-[var(--ink-4)]",
  }[line.kind];

  return (
    <div className="relative flex px-3 md:px-6">
      {line.isFlagged && (
        <motion.span
          aria-hidden
          className="absolute inset-0 bg-[var(--neg)]/15"
          style={{ opacity: flagOpacity }}
        />
      )}
      <span className="relative w-7 shrink-0 text-[var(--ink-4)] md:w-9">
        {line.number}
      </span>
      <span className="relative w-4 shrink-0 text-[var(--pos)]">
        {MARKERS[line.kind]}
      </span>
      <code className={`relative truncate whitespace-pre font-[inherit] ${color}`}>
        {line.code || " "}
      </code>
    </div>
  );
}

function Finding({
  finding,
  at,
  scan,
}: {
  finding: (typeof FINDINGS)[number];
  at: number;
  scan: MotionValue<number>;
}) {
  const opacity = useTransform(scan, [at, at + FADE], [0, 1]);
  const x = useTransform(scan, [at, at + FADE], [24, 0]);
  return (
    <motion.li style={{ opacity, x }} className="text-[12px] leading-relaxed md:text-[13px]">
      <span className="font-semibold text-[var(--neg)]">
        {finding.label}, line {finding.line}
      </span>
      <span className="block text-[var(--ink-2)]">{finding.text}</span>
    </motion.li>
  );
}
