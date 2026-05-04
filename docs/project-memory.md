# Project Memory

## Project
- Name: Landing Page
- Frontend path: `frontend`
- PRD source: `../prd.md`
- Current focus: landing page static marketing untuk `Angkringan Pinggir Jalan` dengan tema `Neon Gerobak Midnight`

## Goal
- Menjaga landing page satu halaman tetap kuat untuk conversion.
- Menambahkan halaman detail menu per item agar setiap menu punya URL sendiri dan bisa dibagikan.
- Menambahkan section `Galery` sebagai slot visual additive tanpa mengubah typography scale yang sudah ada.
- Menyimpan dokumentasi handoff langsung di `frontend/docs` sesuai preferensi repo saat ini.

## Stack
- Next.js `16.2.4`
- React `19.2.4`
- TypeScript
- Tailwind CSS v4
- self-hosted local font files for `Manrope`, `Bebas Neue`, and `IBM Plex Mono`
- `shadcn/ui`
- Magic UI components via shadcn registry

## Important Decisions
- Dokumentasi resmi project sekarang ada di `frontend/docs`, bukan di root project.
- Route publik tetap mencakup `/` dan sekarang bertambah `/menu/[slug]`.
- Menu detail v1 memakai data lokal statis dari `frontend/data/site-content.ts`.
- Jika foto asli belum ada, halaman detail memakai decorative visual placeholder yang tetap satu bahasa dengan landing page.
- Navbar dan footer sekarang mendukung prefix link supaya bisa dipakai baik di landing page maupun di halaman detail menu.
- Navigasi landing sekarang juga mencakup anchor `#galery`.
- Visual navbar sekarang memakai shell gelap yang lebih solid agar tetap terbaca di atas background cinematic dan tidak terasa terlalu transparan di mobile.
- Background global aktif memakai arah `cinematic street`.
- Smooth scrolling sekarang memakai native CSS `scroll-behavior: smooth` dengan `scroll-padding-top` supaya fixed navbar tidak menutup target section.
- Typography kembali memakai `Manrope`, `Bebas Neue`, dan `IBM Plex Mono`, tetapi sekarang disimpan lokal di `frontend/app/fonts` dan dihubungkan lewat `next/font/local` supaya build tetap stabil.

## Verified Structure
- `frontend/app/page.tsx`
  - landing page utama
- `frontend/app/fonts`
  - font files lokal untuk body, display, dan mono
- `frontend/app/menu/[slug]/page.tsx`
  - halaman detail menu statis per item
- `frontend/data/site-content.ts`
  - content model landing + menu detail + gallery
  - helper `getMenuBySlug`
- `frontend/components/landing/menu-image-card.tsx`
  - komponen reusable untuk slot gambar menu di landing dan detail page
- `frontend/components/landing/gallery-section.tsx`
  - section `Galery` additive dengan mosaic grid statis
- `frontend/lib/whatsapp.ts`
  - helper `createWhatsappLink(message: string)`
- `frontend/components/landing/navbar.tsx`
  - mendukung `homePrefix`
- `frontend/components/landing/footer.tsx`
  - mendukung `homePrefix`
- `frontend/components/landing/menu-3d-card.tsx`
  - card landing mengarah ke halaman detail
## Content Model
- `MenuItem` sekarang mencakup:
  - `slug`
  - `name`
  - `description`
  - `longDescription`
  - `highlights`
  - `pairing`
  - `ctaMessage`
  - `imageSrc`
  - `imageAlt`
  - `imageReady`
  - `price`
  - `badge`
- `GalleryItem` mencakup:
  - `title`
  - `caption`
  - `badge`
  - `imageSrc`
  - `imageAlt`
  - `imageReady`

## Current UX Shape
- Landing page tetap jadi entry point utama.
- Section menu sekarang berfungsi sebagai teaser ke route detail.
- Section `Galery` sekarang berada di antara `Suasana` dan `Testimoni`.
- Halaman detail menu berisi:
  - ringkasan item
  - harga dan CTA WhatsApp khusus item
  - highlights menu
  - pairing recommendation
  - rekomendasi menu lain

## Placeholder Data To Replace Later
- nomor WhatsApp final
- copy final per menu
- highlight final per menu
- pairing final per menu
- file gambar asli di `frontend/public/images/menus/`
- file gambar asli section `Galery` di `frontend/public/images/gallery/`
- testimoni pelanggan final
- aset visual nyata untuk detail menu dan suasana

## Validation
- `npm run lint`
- `npm run build`

## Local Run
```powershell
cd frontend
npm run dev
```

## Next Best Steps
- Isi copy detail menu dengan data owner final
- Tambahkan foto tiap menu ke `frontend/public/images/menus/` lalu ubah `imageReady` menjadi `true`
- Tambahkan foto gallery ke `frontend/public/images/gallery/` lalu ubah `imageReady` item terkait menjadi `true`
- Tambahkan OG image per menu jika nanti butuh share preview yang lebih bagus
