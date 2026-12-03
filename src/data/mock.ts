export type Activity = { jenis: "progres" | "dokumen" | "pembayaran"; waktu: string; project: string; vendor?: string; client?: string; judul: string; deskripsi?: string; tersembunyi?: boolean };
export type Payment = { id: number; project: string; kode: string; termin: number; total_termin: number; jatuh_tempo: string; tanggal_bayar?: string | null; jumlah: number; dibayar: number; sisa: number; status: string; metode?: string; keterangan?: string };
export type Project = { id: number; kode: string; nama: string; status: string; tanggal_acara: string; lokasi: string; vendors: number; progress: number; client: string };

export const adminKpi = {
  clients: 3,
  activeProjects: 1,
  projects: 3,
  vendors: 6,
  assignments: 7,
  packageValue: 520000000,
  packagePaid: 320000000,
  packageSisa: 200000000,
  vendorNilai: 108000000,
  vendorDibayar: 47000000,
  rataProgress: 68.5,
  terlambat: 1,
};

export const clientKpi = {
  total_project: 1,
  berjalan: 1,
  selesai: 0,
  rata_progress: 68.5,
  terlambat: 1,
  sisa: 50000000,
  jumlah_termin: 3,
};

export const projects: Project[] = [
  { id: 1, kode: "WD-2026-001", nama: "Pernikahan Adyatma & Anindya", status: "berjalan", tanggal_acara: "2026-12-20", lokasi: "Hotel Grand Semanggi, Jakarta", vendors: 4, progress: 68.5, client: "Adyatma Pratama" },
  { id: 2, kode: "WD-2026-002", nama: "Resepsi Bima & Citra", status: "selesai", tanggal_acara: "2026-11-10", lokasi: "The Royal Hall, Bandung", vendors: 2, progress: 100, client: "Bima Santoso" },
  { id: 3, kode: "WD-2026-003", nama: "Akad Dewi & Farhan", status: "planning", tanggal_acara: "2027-01-15", lokasi: "Masjid Istiqlal, Jakarta", vendors: 1, progress: 12, client: "Dewi Lestari" },
];

export const clientProjects = projects.filter((p) => p.client === "Adyatma Pratama");

export type Assignment = {
  id: number;
  vendor: string;
  layanan: string;
  status: string;
  progress: number;
  mulai: string;
  selesai: string;
  kesepakatan: string;
  nilai: number;
  dp: number;
};

export const clientAssignments: Assignment[] = [
  { id: 1, vendor: "Dekorasi Bunga Indah", layanan: "Dekorasi", status: "proses", progress: 75, mulai: "2026-11-01", selesai: "2026-12-15", kesepakatan: "2026-10-10", nilai: 20000000, dp: 10000000 },
  { id: 2, vendor: "Catering Rasa Nusantara", layanan: "Catering", status: "proses", progress: 60, mulai: "2026-11-05", selesai: "2026-12-18", kesepakatan: "2026-10-12", nilai: 35000000, dp: 15000000 },
  { id: 3, vendor: "Lensa Abadi", layanan: "Fotografi", status: "selesai", progress: 100, mulai: "2026-10-01", selesai: "2026-12-20", kesepakatan: "2026-09-20", nilai: 12000000, dp: 12000000 },
  { id: 4, vendor: "MUA Glow", layanan: "Makeup", status: "belum_mulai", progress: 0, mulai: "2026-12-01", selesai: "2026-12-20", kesepakatan: "2026-11-01", nilai: 8000000, dp: 0 },
];

export const activities: Activity[] = [
  { jenis: "progres", waktu: "2026-11-30T14:20:00+07:00", project: "Pernikahan Adyatma & Anindya", vendor: "Dekorasi Bunga Indah", judul: "Update progres: Moodboard final disetujui", deskripsi: "Dekorasi utama dan meja tamu sudah sesuai konsep rustic gold." },
  { jenis: "pembayaran", waktu: "2026-11-29T10:00:00+07:00", project: "Pernikahan Adyatma & Anindya", judul: "Pembayaran paket diperbarui", deskripsi: "Rp200.000.000 dari Rp250.000.000 sudah diterima · sisa Rp50.000.000." },
  { jenis: "dokumen", waktu: "2026-11-28T16:45:00+07:00", project: "Pernikahan Adyatma & Anindya", vendor: "Lensa Abadi", judul: "Dokumen: Kontrak", deskripsi: "KTR-001 — Kontrak fotografi telah diunggah." },
  { jenis: "pembayaran", waktu: "2026-11-28T15:30:00+07:00", project: "Pernikahan Adyatma & Anindya", vendor: "Dekorasi Bunga Indah", judul: "Pembayaran vendor dicatat", deskripsi: "Rp10.000.000 dibayarkan ke vendor dekorasi." },
  { jenis: "progres", waktu: "2026-11-27T09:15:00+07:00", project: "Pernikahan Adyatma & Anindya", vendor: "Catering Rasa Nusantara", judul: "Update progres: Tasting menu selesai", deskripsi: "Menu final dikonfirmasi client, tinggal penyesuaian jumlah porsi." },
];

export const clientPayments: Payment[] = [
  { id: 1, project: "Pernikahan Adyatma & Anindya", kode: "WD-2026-001", termin: 1, total_termin: 3, jatuh_tempo: "2026-10-01", tanggal_bayar: "2026-10-01", jumlah: 200000000, dibayar: 200000000, sisa: 0, status: "lunas", metode: "Transfer", keterangan: "DP 80%" },
  { id: 2, project: "Pernikahan Adyatma & Anindya", kode: "WD-2026-001", termin: 2, total_termin: 3, jatuh_tempo: "2026-12-10", tanggal_bayar: null, jumlah: 30000000, dibayar: 0, sisa: 30000000, status: "jatuh_tempo", metode: "—", keterangan: "Termin 12%" },
  { id: 3, project: "Pernikahan Adyatma & Anindya", kode: "WD-2026-001", termin: 3, total_termin: 3, jatuh_tempo: "2026-12-18", tanggal_bayar: null, jumlah: 20000000, dibayar: 0, sisa: 20000000, status: "belum_bayar", metode: "—", keterangan: "Pelunasan 8%" },
];

export const clientDuePayments: Payment[] = [clientPayments[1]];

export const adminDuePayments: Payment[] = [
  clientPayments[1],
  { id: 4, project: "Akad Dewi & Farhan", kode: "WD-2026-003", termin: 1, total_termin: 3, jatuh_tempo: "2026-12-15", tanggal_bayar: null, jumlah: 45000000, dibayar: 0, sisa: 45000000, status: "jatuh_tempo", metode: "—", keterangan: "DP 30%" },
];

export const adminReportRows = [
  { project: "WD-2026-001 Pernikahan Adyatma & Anindya", client: "Adyatma Pratama", vendor: "Dekorasi Bunga Indah", layanan: "Dekorasi", status: "proses", progress: "75%", nilai: "Rp20.000.000", dibayar: "Rp10.000.000", sisa: "Rp10.000.000" },
  { project: "WD-2026-001 Pernikahan Adyatma & Anindya", client: "Adyatma Pratama", vendor: "Catering Rasa Nusantara", layanan: "Catering", status: "proses", progress: "60%", nilai: "Rp35.000.000", dibayar: "Rp15.000.000", sisa: "Rp20.000.000" },
  { project: "WD-2026-002 Resepsi Bima & Citra", client: "Bima Santoso", vendor: "Lensa Abadi", layanan: "Fotografi", status: "selesai", progress: "100%", nilai: "Rp12.000.000", dibayar: "Rp12.000.000", sisa: "Rp0" },
];

export const adminPaymentRows = [
  { project: "WD-2026-001 Pernikahan Adyatma & Anindya", termin: 1, total_termin: 3, jatuh_tempo: "2026-10-01", jumlah: "Rp200.000.000", dibayar: "Rp200.000.000", sisa: "Rp0", status: "lunas" },
  { project: "WD-2026-001 Pernikahan Adyatma & Anindya", termin: 2, total_termin: 3, jatuh_tempo: "2026-12-10", jumlah: "Rp30.000.000", dibayar: "Rp0", sisa: "Rp30.000.000", status: "jatuh_tempo" },
  { project: "WD-2026-001 Pernikahan Adyatma & Anindya", termin: 3, total_termin: 3, jatuh_tempo: "2026-12-18", jumlah: "Rp20.000.000", dibayar: "Rp0", sisa: "Rp20.000.000", status: "belum_bayar" },
  { project: "WD-2026-002 Resepsi Bima & Citra", termin: 1, total_termin: 1, jatuh_tempo: "2026-10-20", jumlah: "Rp120.000.000", dibayar: "Rp120.000.000", sisa: "Rp0", status: "lunas" },
  { project: "WD-2026-003 Akad Dewi & Farhan", termin: 1, total_termin: 3, jatuh_tempo: "2026-12-15", jumlah: "Rp45.000.000", dibayar: "Rp0", sisa: "Rp45.000.000", status: "jatuh_tempo" },
  { project: "WD-2026-003 Akad Dewi & Farhan", termin: 2, total_termin: 3, jatuh_tempo: "2027-01-05", jumlah: "Rp60.000.000", dibayar: "Rp0", sisa: "Rp60.000.000", status: "belum_bayar" },
  { project: "WD-2026-003 Akad Dewi & Farhan", termin: 3, total_termin: 3, jatuh_tempo: "2027-01-15", jumlah: "Rp45.000.000", dibayar: "Rp0", sisa: "Rp45.000.000", status: "belum_bayar" },
];

export const clientReportRows = [
  { project: "WD-2026-001 Pernikahan Adyatma & Anindya", vendor: "Dekorasi Bunga Indah", layanan: "Dekorasi", status: "proses", progress: "75%", target: "2026-12-15" },
  { project: "WD-2026-001 Pernikahan Adyatma & Anindya", vendor: "Catering Rasa Nusantara", layanan: "Catering", status: "proses", progress: "60%", target: "2026-12-18" },
  { project: "WD-2026-001 Pernikahan Adyatma & Anindya", vendor: "MUA Glow", layanan: "Makeup", status: "belum_mulai", progress: "0%", target: "2026-12-20" },
];
