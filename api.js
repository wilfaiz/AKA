const express = require("express");
const { performance } = require("perf_hooks"); // 🔥 WAJIB
const app = express();

app.use(express.json());

// CORS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

// =====================
// ITERATIF
// =====================
function investmentIterative(initial, rates) {
  let amount = initial;
  for (let r of rates) {
    amount += amount * r;
  }
  return amount;
}

// =====================
// REKURSIF
// =====================
function investmentRecursive(amount, rates, year = 0) {
  if (year === rates.length) return amount;
  return investmentRecursive(
    amount + amount * rates[year],
    rates,
    year + 1
  );
}

// =====================
// ENDPOINT
// =====================
app.post("/calculate", (req, res) => {
  const { initial, rates } = req.body;

  if (typeof initial !== "number" || !Array.isArray(rates)) {
    return res.status(400).json({ error: "Input tidak valid" });
  }

  // ITERATIVE
  const iterStart = performance.now();
  const iterResult = investmentIterative(initial, rates);
  const iterTime = performance.now() - iterStart;

  // RECURSIVE
  const recStart = performance.now();
  const recResult = investmentRecursive(initial, rates);
  const recTime = performance.now() - recStart;

  res.json({
    period: rates.length,
    iterative: {
      result: iterResult,
      time_ms: Number(iterTime.toFixed(6))
    },
    recursive: {
      result: recResult,
      time_ms: Number(recTime.toFixed(6))
    }
  });
});

// =====================
app.listen(8080, () => {
  console.log("✅ API running at http://localhost:8080");
});
