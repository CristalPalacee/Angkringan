# Worklog

## 2026-05-04 - Landing V1

### Scope
- Implementasi landing page v1 berdasarkan `prd.md`
- Menyiapkan dokumentasi repo-level untuk handoff sesi berikutnya

### Work Completed
- Inisialisasi `shadcn/ui` di `frontend`
- Menambahkan komponen Magic UI relevan
- Mengganti template default Next.js dengan landing page satu halaman penuh
- Mengubah metadata SEO di `frontend/app/layout.tsx`
- Mengganti font ke `Manrope`, `Bebas Neue`, dan `IBM Plex Mono`
- Membangun token tema `Neon Gerobak Midnight` di `frontend/app/globals.css`
- Menambahkan layer data typed terpusat di `frontend/data/site-content.ts`
- Menambahkan helper `createWhatsappLink(message: string)` di `frontend/lib/whatsapp.ts`
- Menambahkan komponen landing utama

## 2026-05-04 - Responsive Fix Pass

### Scope
- Perbaikan mobile friendliness pada navbar, hero, dan menu card

### Work Completed
- Mengecilkan dan memberi `truncate` pada wordmark navbar mobile
- Menyusun ulang hero menjadi headline fluid
- Mengubah badge hero, CTA, dan panel `OPEN LATE`
- Mengurangi tekanan visual pada menu cards di mobile
- Menurunkan ukuran default `SectionHeading` untuk layar kecil

## 2026-05-04 - Background Refresh Pass

### Scope
- Mengganti background global agar lebih cinematic dan premium

### Work Completed
- Mengubah background global menjadi sistem berlapis
- Menambahkan glow lampu jalan, wet asphalt texture, haze, dan vignette
- Menyesuaikan intensitas background di mobile

## 2026-05-04 - Menu Detail Pages + Docs Relocation

### Scope
- Menambahkan route detail menu per item
- Memindahkan dokumentasi resmi ke `frontend/docs`

### Work Completed
- Menambahkan route `frontend/app/menu/[slug]/page.tsx`
- Menambahkan `generateStaticParams` dan metadata per menu
- Memperluas `MenuItem` dengan `slug`, `longDescription`, `highlights`, `pairing`, dan `ctaMessage`
- Mengubah menu cards agar menuju route detail
- Menyesuaikan navbar dan footer agar tetap benar di landing dan detail page
- Menambahkan helper `getMenuBySlug`
- Memindahkan `project-memory.md` dan `worklog.md` ke `frontend/docs`

### Validation Run
```powershell
cd frontend
npm run lint
npm run build
```

### Notes
- Detail menu v1 masih memakai placeholder copy.
- Route detail siap dipoles lagi saat data owner final atau foto menu sudah ada.

## 2026-05-04 - Menu Image Slot Pass

### Scope
- Menambahkan komponen gambar menu reusable untuk landing page dan halaman detail.

### Work Completed
- Menambahkan `frontend/components/landing/menu-image-card.tsx`
- Menambahkan field `imageSrc`, `imageAlt`, dan `imageReady` ke model `MenuItem`
- Menyambungkan slot gambar ke menu cards di landing
- Menyambungkan slot gambar ke panel visual halaman detail menu
- Menambahkan folder target gambar di `frontend/public/images/menus/` beserta panduan path

### Validation Run
```powershell
cd frontend
npm run lint
npm run build
```

### Notes
- Selama `imageReady` masih `false`, komponen akan menampilkan placeholder dengan path file yang perlu diisi.
- Setelah gambar tersedia, cukup ubah `imageReady` item terkait menjadi `true`.

## 2026-05-04 - Smooth Scroll Pass

### Scope
- Membuat perilaku scroll terasa lebih halus untuk scroll biasa dan anchor navigation.

### Work Completed
- Menguji pendekatan smooth scroll berbasis JS lalu menariknya kembali karena terasa patah-patah
- Mengaktifkan smooth scroll native browser lewat `scroll-behavior: smooth`
- Mempertahankan `scroll-padding-top` agar anchor tidak ketutup navbar fixed
- Memindahkan `Manrope`, `Bebas Neue`, dan `IBM Plex Mono` menjadi self-hosted local fonts
- Menyambungkan kembali tipografi lama lewat `next/font/local` agar visual tetap sama tetapi build stabil tanpa fetch font eksternal

### Validation Run
```powershell
cd frontend
npm run lint
npm run build
```

### Notes
- Pendekatan final sengaja dibuat native karena terasa lebih stabil untuk halaman dengan background dan efek visual saat ini.
- Nuansa tipografi lama sudah dikembalikan, tetapi sekarang sumber font ada di repo agar tidak bergantung ke jaringan saat build.

## 2026-05-04 - Galery Section Pass

### Scope
- Menambahkan section `Galery` secara additive tanpa mengubah ukuran font dan tanpa merombak section lama.

### Work Completed
- Menambahkan anchor navigasi `#galery`
- Menambahkan type `GalleryItem`
- Menambahkan `gallerySection` dan `galleryItems` ke `frontend/data/site-content.ts`
- Menambahkan `frontend/components/landing/gallery-section.tsx`
- Menyisipkan section `Galery` di antara `Suasana` dan `Testimoni`
- Menambahkan folder target aset di `frontend/public/images/gallery/` beserta panduan file

### Validation Run
```powershell
cd frontend
npm run lint
npm run build
```

### Notes
- Gallery v1 memakai mosaic grid statis dan placeholder image slot campuran `menu + gerobak + suasana`.
- Typography scale sengaja tidak diubah; penyesuaian hanya di layout, spacing, dan visual surface.

## 2026-05-04 - Navbar Visual Pass

### Scope
- Mengganti visual navbar yang terlalu transparan agar lebih jelas dan nyaman dilihat, tanpa mengubah ukuran font.

### Work Completed
- Mengubah shell navbar menjadi lebih solid dengan base gelap, border halus, dan glow tipis
- Mengganti state hover nav item desktop agar lebih jelas dibaca di atas background
- Merapikan tombol CTA desktop dan tombol menu mobile agar tidak terlihat wash out
- Mengubah panel mobile menu menjadi lebih pekat dan lebih kontras

### Validation Run
```powershell
cd frontend
npm run lint
npm run build
```

### Notes
- Pass ini hanya menyentuh visual navbar; ukuran font dipertahankan.
