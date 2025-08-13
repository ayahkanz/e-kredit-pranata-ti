# e-Kredit Pranata TI

**Platform digital untuk pengelolaan dan pengajuan angka kredit Pranata TI.**

## Fitur Utama

1. **Dashboard Personal**  
   Ringkasan kredit, status kenaikan jabatan, notifikasi kegiatan belum lengkap.

2. **Input Kegiatan**  
   Form dinamis berdasarkan kategori, upload bukti, dropdown sub-unsur sesuai lampiran.

3. **Kalkulator Kredit Otomatis**  
   Hitung kredit otomatis, validasi batas maksimal.

4. **Riwayat & Arsip Kegiatan**  
   Filter, ekspor Excel/PDF, status verifikasi.

5. **Simulasi Kenaikan Jabatan**  
   Simulasi pencapaian dan rekomendasi kegiatan.

6. **Verifikasi & Approval**  
   Panel verifikasi untuk atasan, log komentar/revisi.

## Teknologi

- **Frontend:** React.js (PWA-ready)
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **Auth:** SSO ASN / Email OTP (modular)
- **Cloud Hosting:** Azure/GCP/Lokal

## Instalasi (Dev)

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

## Arsitektur
- Monorepo: Frontend & Backend terpisah, komunikasi via REST API.
- Autentikasi siap untuk SSO atau Email OTP.
- Modular: Mudah dikembangkan & diintegrasi, misal ke e-Kinerja BKN.
