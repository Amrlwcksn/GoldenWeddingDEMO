import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const outDir = join(root, "out");
const srcDir = join(root, "src");

const requiredRoutes = [
  "/",
  "/login",
  "/admin/dashboard",
  "/admin/reports",
  "/client/dashboard",
  "/client/payments",
  "/client/profile",
  "/client/reports",
  "/client/projects/1",
  "/client/projects/2",
  "/client/projects/3",
];

const routeMarkers = {
  "/": ["Mengalihkan ke portal login", "/login/"],
  "/login": ["Masuk ke portal", "Akun demo lokal"],
  "/admin/dashboard": ["Project mendatang", "Aktivitas terbaru"],
  "/admin/reports": ["Progres Vendor", "Read-only"],
  "/client/dashboard": ["Pernikahan Adyatma", "Sisa pembayaran"],
  "/client/payments": ["Dekorasi Bunga Indah", "Total dibayar", "Unduh bukti"],
  "/client/profile": ["Data client", "Profil Saya"],
  "/client/reports": ["Nilai termin", "Hanya project Anda"],
  "/client/projects/1": ["Informasi acara", "Vendor terlibat"],
  "/client/projects/2": ["Informasi acara", "Vendor terlibat"],
  "/client/projects/3": ["Informasi acara", "Vendor terlibat"],
};

const errors = [];

function walk(dir) {
  const entries = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) entries.push(...walk(full));
    else entries.push(full);
  }
  return entries;
}

function routeToFile(route) {
  const clean = route.split("?")[0].split("#")[0];
  const normalized = clean.replace(/^\/+|\/+$/g, "");
  return join(outDir, normalized, "index.html");
}

// 1. Every Must-have route must be exported as a static HTML file,
//    with visible sample data and only local assets.
for (const route of requiredRoutes) {
  const file = routeToFile(route);
  let html;
  try {
    html = readFileSync(file, "utf8");
  } catch {
    errors.push(`Route ${route} tidak ditemukan di output: ${relative(root, file)}`);
    continue;
  }
  if (!html.includes("</html>")) {
    errors.push(`Route ${route} tidak menghasilkan HTML lengkap: ${relative(root, file)}`);
    continue;
  }

  for (const marker of routeMarkers[route] ?? []) {
    if (!html.includes(marker)) errors.push(`Data contoh "${marker}" tidak tampil di route ${route}`);
  }

  for (const match of html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)) {
    errors.push(`Resource eksternal di route ${route}: ${match[1]}`);
  }

  for (const match of html.matchAll(/(?:src|href)="(\/_next\/[^"]+)"/g)) {
    const target = join(outDir, match[1].split("?")[0]);
    try {
      statSync(target);
    } catch {
      errors.push(`Aset lokal hilang di route ${route}: ${match[1]}`);
    }
  }
}

// 2. Every internal href must resolve to an exported file.
const assetExtensions = /\.(?:css|js|mjs|ico|png|jpe?g|svg|webp|gif|woff2?|ttf|txt|xml|json)$/i;
for (const file of walk(outDir).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(file, "utf8");
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (!href.startsWith("/") || href.startsWith("/_next/") || assetExtensions.test(href)) continue;
    const target = routeToFile(href);
    try {
      statSync(target);
    } catch {
      errors.push(`Link rusak di ${relative(root, file)}: ${href} -> ${relative(root, target)}`);
    }
  }
}

// 2b. Built CSS must not reference external resources (Expo offline-safe).
for (const file of walk(outDir).filter((f) => f.endsWith(".css"))) {
  const css = readFileSync(file, "utf8");
  for (const match of css.matchAll(/url\(\s*["']?(https?:\/\/[^)"']+)/g)) {
    errors.push(`Resource eksternal di CSS ${relative(root, file)}: ${match[1]}`);
  }
}

// 3. No real write/network/storage calls in source.
const forbidden = [
  { pattern: /\bfetch\s*\(/, label: "fetch()" },
  { pattern: /\baxios\b/, label: "axios" },
  { pattern: /\bXMLHttpRequest\b/, label: "XMLHttpRequest" },
  { pattern: /\blocalStorage\b/, label: "localStorage" },
  { pattern: /\bsessionStorage\b/, label: "sessionStorage" },
  { pattern: /method\s*=\s*["']post["']/i, label: 'method="post"' },
  { pattern: /\/api\//, label: "/api/ path" },
];

for (const file of walk(srcDir).filter((f) => /\.(?:ts|tsx)$/.test(f))) {
  const code = readFileSync(file, "utf8");
  for (const { pattern, label } of forbidden) {
    if (pattern.test(code)) errors.push(`Pola terlarang (${label}) di ${relative(root, file)}`);
  }
}

// 4. Write actions must show demo-only feedback.
const formFiles = walk(srcDir).filter((f) => f.endsWith(".tsx") && /<form\b/.test(readFileSync(f, "utf8")));
for (const file of formFiles) {
  const code = readFileSync(file, "utf8");
  if (!/onSubmit=/.test(code) || !/preventDefault\(\)/.test(code)) {
    errors.push(`Form tanpa onSubmit/preventDefault (berpotensi submit nyata) di ${relative(root, file)}`);
  }
}

if (errors.length) {
  console.error("Check demo GAGAL:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`OK: ${requiredRoutes.length} route Must-have tersedia dengan data contoh.`);
console.log("OK: semua link internal mengarah ke halaman yang diekspor.");
console.log("OK: semua aset lokal; tidak ada resource eksternal (siap presentasi offline).");
console.log("OK: tidak ada fetch/axios/storage/API atau form yang submit ke server.");
