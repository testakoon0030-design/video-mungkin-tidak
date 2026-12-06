# video-mungkin-tidak

Proyek short animasi vertikal bergaya **"2D characters in a colourful 3D world"**:
karakter kartun datar di dunia 3D yang dilukis, garis tinta, lens blur, kamera
meluncur, dan suara narasi. Rendering memakai **Remotion + three.js**.

Proyek ini disiapkan dari skill [`cartoon-3d-short`](cartoon-3d-short/SKILL.md).
Contoh yang sudah terbukti: **The Bridge That Fell for a Song** (67 detik,
1080x1920, 30 fps).

## Struktur

| Path | Isi |
|---|---|
| `src/index.ts` | Entry Remotion (`registerRoot`) |
| `src/Root.tsx` | Komposisi `BridgeShort`, 1080x1920, 30 fps |
| `src/videos/bridge/` | Source lengkap contoh bridge: world, karakter, ink, lens blur, grade, story/camera |
| `scripts/` | Helper stills, side-by-side sheet, shot merge, QA frame-by-frame |
| `audio/` | Template suara: SFX, musik, mix |
| `voice/` | Tempat `voice.wav` + `words.json` |
| `public/bridge/kenney/` | Tempat GLB prop Kenney (opsional, lihat README di dalamnya) |
| `cartoon-3d-short/` | Skill asli: pipeline, aturan, referensi gaya |

## Kebutuhan

- Node.js 20 atau lebih baru
- Python 3
- ffmpeg
- Remotion akan mengunduh Chrome Headless Shell sendiri

## Menjalankan lokal

```bash
npm install
npm run dev        # Remotion Studio
npm run stills     # tes gambar diam: out/stills/frame_100.jpg, frame_400.jpg
npm run render     # video 1080x1920: out/video.mp4
```

Di mesin dengan GPU, render lebih cepat dengan:

```bash
REMOTION_GL=angle npm run render
```

Di GitHub Actions (tanpa GPU) workflow memakai `swangle` (software rendering).

## Workflow GitHub Actions

File: `.github/workflows/render.yml`

Workflow ini **hanya** berjalan lewat tombol **Run workflow** (`workflow_dispatch`),
tidak pernah otomatis saat push.

1. Buka tab **Actions** di GitHub.
2. Pilih **Render cartoon short**.
3. Klik **Run workflow**.
4. Pilih `mode`:
   - `stills` — tes gambar diam 1080x1920. Isi `frames`, contoh `100,400`.
     Workflow otomatis gagal kalau gambarnya kosong (satu warna).
   - `video` — render video penuh 1080x1920 (bukan 2K).
5. Setelah selesai, hasilnya ada di bagian **Artifacts** dan otomatis terhapus
   setelah **1 hari**.

Workflow memasang Node.js, Python 3, ffmpeg, dependensi npm/Python, dan Chrome
Headless Shell. Kalau `audio/mix.wav` ada, video otomatis di-mux dengan audio;
kalau belum ada, video tetap dirender tanpa audio.

## Catatan aset

Prop Kenney (bunga, lentera, gerobak, kios, kincir, kano) sudah disertakan di
`public/bridge/kenney/` dengan lisensi CC0. Pohon, semak, dan pagar tetap
dibuat prosedural oleh `build.ts`. Kalau salah satu file `.glb` dihapus, prop
itu dilewati dan scene tetap bisa dirender. Detail ada di
`public/bridge/kenney/README.md`.

## Skill

Pipeline lengkap (topik, script, voice, shot plan, look checks, final render,
QA) ada di [`cartoon-3d-short/SKILL.md`](cartoon-3d-short/SKILL.md). Referensi
gaya ada di `cartoon-3d-short/references/` dan hanya untuk belajar; jangan
mengunggah atau menerbitkan file referensinya.
