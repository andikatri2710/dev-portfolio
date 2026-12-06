# Portofolio — Andika Tri Handoyo

Situs portofolio bilingual (ID/EN) untuk recruiter dan klien freelance.

Live: https://andikatri2710.github.io/dev-portfolio/

## Stack

- React 19 + TypeScript
- Vite (`base: './'` supaya aset benar di GitHub Pages `/dev-portfolio/`)
- Tailwind CSS v4
- Deploy: GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)

## Menjalankan lokal

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + bundle ke dist/
npm run preview    # cek hasil build
```

## Mengganti teks dan bahasa

Label UI (tombol, judul section) ada di `src/i18n/ui.ts` — kunci ID dan EN harus sama (dicek TypeScript).

Konten pribadi:

| File | Isi |
| --- | --- |
| `src/data/profile.ts` | Nama, tagline, bio, statistik, path CV, nomor WhatsApp (`whatsappE164`) |
| `src/data/projects.ts` | Studi kasus: masalah, peran, stack, dampak |
| `src/data/experience.ts` | Pengalaman kerja & pendidikan |
| `src/data/services.ts` | Layanan |
| `src/data/skills.ts` | Keahlian |
| `src/data/socials.ts` | GitHub, LinkedIn, email |

Teks `{ id: '…', en: '…' }` mengikuti toggle bahasa. String biasa dipakai di kedua bahasa.

Pilihan bahasa tersimpan di `localStorage` (dibungkus try/catch). URL `?lang=en` memaksa English dan ditulis ulang saat toggle.

## CV PDF

Letakkan file asli di:

`public/cv/Andika-Tri-Handoyo-CV.pdf`

File yang ada sekarang adalah **placeholder**. Ganti isinya, nama file jangan diubah (atau ubah `profile.cvPath`).

## WhatsApp

Isi `whatsappE164` di `src/data/profile.ts` (angka internasional tanpa `+`, contoh `62812xxxxxxxx`). Kartu kontak akan berubah dari TODO menjadi tautan `wa.me`.

## Deploy

1. Push ke `main`.
2. GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Tunggu workflow `Deploy to GitHub Pages`.

URL absolut (canonical, Open Graph, `robots.txt`, `sitemap.xml`) mengarah ke
`https://andikatri2710.github.io/dev-portfolio/`. Jika pindah repo, perbarui keempat lokasi itu.

## og-image.png (1200×630)

Generate dari `tools/og-source.html`:

```bash
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --screenshot=public/og-image.png tools/og-source.html
```

## Struktur

```text
public/            # favicon, robots, sitemap, og-image, cv/
src/components/    # section UI
src/data/          # konten
src/i18n/          # UI strings + LanguageProvider
.github/workflows/ # deploy Pages
```
