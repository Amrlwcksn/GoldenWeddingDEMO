# Golden Wedding Tracker — Demo UI (EXPO)

Demo visual Next.js untuk Golden Wedding Tracker. **Hanya tampilan**: tidak ada database, auth nyata, API tulis, upload, export, atau SSE. Semua data berasal dari `src/data/mock.ts`.

## Menjalankan

```bash
cd DEMO_UI
npm install
npm run dev
```

Buka http://localhost:3000 — halaman `/` langsung mengalihkan ke portal login (`/login`), tanpa landing page.

Build statis untuk EXPO:

```bash
npm run build       # menghasilkan folder out/ (output: export)
npm run lint
npm run check:demo  # cek route Must-have, link internal, data contoh, aset lokal
npm run verify      # build + TypeScript + lint + check:demo sekaligus
```

Presentasi tanpa backend (cukup sajikan folder `out/`):

```bash
python3 -m http.server 4000 --directory out
# buka http://localhost:4000
```

Halaman memakai font dan seluruh aset lokal, jadi tidak butuh koneksi ke Laravel/MySQL
maupun internet.

## Route demo (scope Must-have M-01..M-08)

| Route | Keterangan |
|---|---|
| `/` | Langsung dialihkan ke `/login` (tanpa landing page) |
| `/login` | Form login visual (tanpa auth nyata); pilih Admin/Client |
| `/admin/dashboard` | Dashboard admin: KPI, project, chart, aktivitas, jatuh tempo |
| `/admin/reports` | Laporan admin dengan filter client-side |
| `/client/dashboard` | Dashboard client: KPI, project, chart, aktivitas |
| `/client/projects/[id]` | Detail project client (statis: id 1, 2, 3) |
| `/client/payments` | Termin paket client + progres vendor |
| `/client/reports` | Laporan client dengan filter client-side |
| `/client/profile` | Profil client (form demo) |

## Akun demo (lokal)

| Peran | Email | Password |
|---|---|---|
| Admin WO | `admin@goldenwedding.id` | `password` |
| Client | `adyatma.demo@local.test` | `password` |

Login tidak diverifikasi; pilih peran di form lalu klik Masuk.

## Model data demo

Project contoh memakai model **paket**:

- Nilai paket pernikahan Adyatma & Anindya: **Rp250.000.000**.
- Client membayar bertahap 3 termin: DP 80%, termin 12%, dan pelunasan 8%.
- Sampai data contoh ini, **Rp200.000.000** sudah dibayar; sisa **Rp50.000.000** (Rp30.000.000 jatuh tempo 10 Desember dan Rp20.000.000 jatuh tempo 18 Desember 2026).
- Admin WO mencatat penerimaan termin client dan pembayaran ke vendor secara internal.
- Client hanya melihat termin paket dan progres vendor; nilai/biaya internal vendor tidak ditampilkan di portal client.

## Arah visual

Redesign 2026-12-02 memakai gaya “editorial atelier” yang hangat dan tenang:
latar kertas `#f7f3ec`, kartu putih, border tipis, display Instrument Serif,
UI Instrument Sans, serta aksen gold/sage/clay yang terbatas. Token dan kelas
dasar ada di `src/app/globals.css`. Identitas gold/ink/stone dipertahankan,
tetapi demo tidak lagi mengejar pixel-parity dengan Laravel.

## Catatan demo

- Semua aksi (login, simpan, export, unduh) hanya menampilkan toast “mode demo”; tidak ada data yang disimpan.
- Indikator realtime bersifat statis.
- Data contoh langsung terlihat dan tidak memerlukan backend.
- Seluruh font/aset lokal; tidak ada request eksternal saat presentasi.
- Route statis diekspor ke `out/` untuk presentasi tanpa server backend.
