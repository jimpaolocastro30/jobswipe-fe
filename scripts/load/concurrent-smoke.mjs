/**
 * Lightweight concurrent GET smoke (Phase 5 load-testing shell).
 *
 * Usage: node scripts/load/concurrent-smoke.mjs [baseUrl] [concurrency] [durationSec]
 * Example: node scripts/load/concurrent-smoke.mjs http://127.0.0.1:3003 30 15
 */

const base = process.argv[2] ?? "http://127.0.0.1:3003";
const concurrency = Math.max(1, Number(process.argv[3] ?? 20));
const durationSec = Math.max(1, Number(process.argv[4] ?? 10));

const paths = ["/", "/pricing", "/about", "/api/health"];

async function worker(id, stopAt) {
  let count = 0;
  let errors = 0;
  while (Date.now() < stopAt) {
    const path = paths[count % paths.length];
    const url = new URL(path, base).toString();
    try {
      const res = await fetch(url, { redirect: "manual" });
      if (!res.ok) errors += 1;
    } catch {
      errors += 1;
    }
    count += 1;
  }
  return { id, count, errors };
}

const stopAt = Date.now() + durationSec * 1000;
const workers = Array.from({ length: concurrency }, (_, i) =>
  worker(i, stopAt),
);

console.log(
  JSON.stringify(
    { base, concurrency, durationSec, paths },
    null,
    2,
  ),
);

const results = await Promise.all(workers);
const total = results.reduce((a, r) => a + r.count, 0);
const errs = results.reduce((a, r) => a + r.errors, 0);
console.log(
  JSON.stringify(
    {
      requests: total,
      errors: errs,
      rps: (total / durationSec).toFixed(1),
    },
    null,
    2,
  ),
);

if (errs > total * 0.05) {
  console.error("More than 5% errors — failing.");
  process.exit(1);
}
