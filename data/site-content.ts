export type BrandInfo = {
  name: string;
  wordmark: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
  city: string;
  hours: string;
};

export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type MenuItem = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  highlights: string[];
  pairing: string;
  ctaMessage: string;
  imageSrc: string;
  imageAlt: string;
  imageReady?: boolean;
  price: string;
  badge: string;
};

export type PackageItem = {
  name: string;
  description: string;
  items: string[];
  price: string;
  badge: string;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role?: string;
};

export type LocationInfo = {
  address: string;
  city: string;
  hours: string;
  parking: string;
  mapLabel: string;
  mapUrl: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type GalleryItem = {
  title: string;
  caption: string;
  badge: string;
  imageSrc: string;
  imageAlt: string;
  imageReady?: boolean;
};

type ReasonItem = {
  title: string;
  description: string;
  stat: string;
};

type AtmosphereItem = {
  title: string;
  description: string;
  accent: string;
};

export const siteContent = {
  brand: {
    name: "Angkringan Pinggir Jalan",
    wordmark: "ANGKRINGAN//MIDNIGHT",
  
    tagline: "Nongkrong Tengah Malam, Rasa Tetap Merakyat.",
    description:
      "Warung angkringan neon bergaya street-food malam dengan menu murah, kopi hangat, sate bakar, dan tempat ngobrol santai sampai larut.",
    whatsappNumber: "6281234567890",
    city: "Cirebon",
    hours: "18.00 - 02.00",
  } satisfies BrandInfo,
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Paket", href: "#paket" },
    { label: "Suasana", href: "#suasana" },
    { label: "Galery", href: "#galery" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Lokasi", href: "#lokasi" },
  ] satisfies NavItem[],
  hero: {
    headline: "Angkringan Pinggir Jalan",
    badge: "Buka 18.00 - 02.00 • Pinggir jalan • Harga anak muda",
    title: "Nongkrong Malam Malam,",
    highlightedTitle: "Langsung Saja disini.",
    description:
      "Lampu jalan, asap sate, kopi panas, dan nasi kucing yang tetap ramah di kantong.",
    primaryCta: "Pesan via WhatsApp",
    secondaryCta: "Lihat Street Menu",
    primaryMessage: "Halo, saya mau pesan menu Angkringan Pinggir Jalan.",
    stats: [
      { label: "Menu favorit malam", value: "12+" },
      { label: "Jam nongkrong", value: "8 jam" },
      { label: "Harga mulai", value: "Rp 3K" },
    ],
  },
  menuSection: {
    kicker: "Street Menu",
    title: "Menu angkringan yang tampil seperti kartu koleksi malam hari.",
    description:
      "Tetap merakyat di rasa dan harga, tapi dibungkus dengan visual gelap, glow neon, dan efek 3D saat di-hover di desktop.",
  },
  menuItems: [
    {
      slug: "Mie Goreng",
      name: "Mie Goreng",
      description:
        "Mie goreng khas angkringan dengan sambal pedas dan lauk sederhana yang bikin balik lagi.",
      longDescription:
        "Menu kecil yang justru jadi alasan banyak orang susah pulang cepat. Nasinya ringan, sambalnya nendang, dan lauk sederhananya pas untuk mulai nongkrong tanpa bikin terlalu kenyang di awal.",
      highlights: [
        "Porsi ringan untuk bukaan nongkrong",
        "Sambal pedas yang tetap ramah di lidah",
        "Cocok dipadukan dengan sate dan teh hangat",
      ],
      pairing: "Paling pas ditemani sate usus atau wedang jahe saat malam mulai dingin.",
      ctaMessage: "Halo, saya mau pesan Nasi Kucing Bara.",
      imageSrc: "/images/menus/nasi-kucing-bara.jpg",
      imageAlt: "Foto menu Nasi Kucing Bara",
      imageReady: false,
      price: "Rp 4.000",
      badge: "Favorit Anak Kos",
    },
    {
      slug: "Sosis Bakar",
      name: "Sosis Bakar DLL.",
      description:
        "SOSIS bakar dengan manis pedas dan aroma asap jalanan yang paling dicari saat lapar malam.",
      longDescription:
        "SOSIS ini jadi menu yang paling cepat habis saat meja mulai ramai. Bumbu manis pedasnya menempel kuat, aromanya smoky, dan sensasinya cocok buat yang datang hanya mau ngemil lalu berakhir nambah banyak.",
      highlights: [
        "Aroma bakaran paling terasa",
        "Rasa manis pedas yang bikin nagih",
        "Pilihan aman untuk sharing satu meja",
      ],
      pairing: "Enak dipasangkan dengan kopi jos atau es teh saat nongkrong rame-rame.",
      ctaMessage: "Halo, saya mau pesan Sate Usus Neon.",
      imageSrc: "/images/menus/sate-usus-neon.jpg",
      imageAlt: "Foto menu Sate Usus Neon",
      imageReady: false,
      price: "Rp 3.000",
      badge: "Best Seller",
    },
    {
      slug: "kopi-jos-midnight",
      name: "Kopi Jos Midnight",
      description:
        "Kopi panas dengan arang khas dan vibe begadang yang cocok untuk obrolan panjang.",
      longDescription:
        "Dibuat untuk teman begadang yang butuh minuman hangat tapi tetap punya karakter. Sensasi arang khas memberi rasa yang unik dan jadi identitas kuat untuk momen ngobrol sampai malam makin sepi.",
      highlights: [
        "Panas dan cocok untuk malam panjang",
        "Karakter arang khas yang memorable",
        "Teman paling pas untuk ngobrol atau lembur",
      ],
      pairing: "Paling cocok ditemani gorengan ringan atau sate usus bakar.",
      ctaMessage: "Halo, saya mau pesan Kopi Jos Midnight.",
      imageSrc: "/images/menus/kopi-jos-midnight.jpg",
      imageAlt: "Foto menu Kopi Jos Midnight",
      imageReady: false,
      price: "Rp 7.000",
      badge: "Wajib Coba",
    },
    {
      slug: "wedang-jahe-lampu-jalan",
      name: "Wedang Jahe Lampu Jalan",
      description:
        "Minuman jahe hangat untuk malam berangin, mantap buat teman sate dan gorengan.",
      longDescription:
        "Kalau malam mulai berangin, menu ini jadi penyeimbang yang bikin suasana langsung terasa lebih hangat. Jahe dan manisnya dibuat pas untuk jadi teman ngobrol santai tanpa terasa terlalu berat.",
      highlights: [
        "Hangat dan menenangkan untuk malam dingin",
        "Pilihan minuman non-kopi yang tetap kuat karakter",
        "Cocok jadi jeda di tengah meja yang ramai",
      ],
      pairing: "Ideal ditemani nasi kucing atau gorengan saat angin malam mulai terasa.",
      ctaMessage: "Halo, saya mau pesan Wedang Jahe Lampu Jalan.",
      imageSrc: "/images/menus/wedang-jahe-lampu-jalan.jpg",
      imageAlt: "Foto menu Wedang Jahe Lampu Jalan",
      imageReady: false,
      price: "Rp 6.000",
      badge: "Hangat",
    },
  ] satisfies MenuItem[],
  packages: [
    {
      name: "Paket Biasa",
      description: "Ringan di harga, tetap bikin kenyang dan betah ngobrol.",
      items: ["2 nasi kucing", "2 sate pilihan", "1 es teh"],
      price: "Rp 15.000",
      badge: "Paling hemat",
    },
    {
      name: "Paket Begadang",
      description: "Pas untuk  lembur, atau ngobrol sampai tutup.",
      items: ["1 kopi jos", "2 sate usus", "1 gorengan mix"],
      price: "Rp 18.000",
      badge: "Shift malam",
    },
    {
      name: "Paket Circle",
      description: "Satu meja langsung ramai tanpa ribet hitung satuan.",
      items: ["5 nasi kucing", "10 sate campur", "4 minuman"],
      price: "Rp 55.000",
      badge: "Rame-rame",
    },
  ] satisfies PackageItem[],
  reasons: [
    {
      title: "Harga anak muda",
      description:
        "Menu dibuat untuk nongkrong lama tanpa takut dompet jebol, dari sate sampai minuman hangat.",
      stat: "Mulai 3K",
    },
    {
      title: "Cocok buat malam",
      description:
        "Buka sampai dini hari untuk mahasiswa, pekerja malam, komunitas, atau siapa pun yang baru hidup setelah magrib.",
      stat: "Sampai 02.00",
    },
  ] satisfies ReasonItem[],
  atmosphere: [
    {
      title: "Aspal basah & lampu kuning",
      description:
        "Permukaan gelap dengan glow hangat bikin suasana gerobak terasa hidup dari jauh.",
      accent: "Lamp glow",
    },
    {
      title: "Asap sate & kopi panas",
      description:
        "Aroma visual yang dijual bukan cuma makanan, tapi momen nongkrong yang bikin susah pulang.",
      accent: "Smoke line",
    },
    {
      title: "Tempat kumpul santai",
      description:
        "Cocok untuk obrolan kecil, briefing komunitas, atau sekadar transit malam sambil cari hangat.",
      accent: "Circle ready",
    },
  ] satisfies AtmosphereItem[],
  gallerySection: {
    kicker: "Galery",
    title: "Galery Nongkrong",
    description:
      "Section ini disiapkan untuk campuran foto menu, gerobak, dan suasana malam. Untuk sekarang semua slot masih placeholder agar nanti tinggal diganti dengan gambar final.",
  },
  galleryItems: [
    {
      title: "Gerobak utama dengan lampu neon",
      caption:
        "Slot hero untuk foto paling kuat: gerobak depan, lampu menyala, dan suasana malam yang langsung menjelaskan vibe tempat.",
      badge: "Hero Frame",
      imageSrc: "/images/gallery/gerobak-neon-utama.jpg",
      imageAlt: "Placeholder foto gerobak utama angkringan di malam hari",
      imageReady: false,
    },
    {
      title: "Close-up menu favorit",
      caption:
        "Ideal untuk makanan yang paling sering dipesan agar section ini tetap terasa jualan, bukan hanya dekoratif.",
      badge: "Menu Shot",
      imageSrc: "/images/gallery/menu-close-up-favorit.jpg",
      imageAlt: "Placeholder close-up menu favorit angkringan",
      imageReady: false,
    },
    {
      title: "Sate dan asap bakaran",
      caption:
        "Foto detail yang menangkap asap, bara, dan tekstur bakaran supaya atmosfer malam terasa lebih hidup.",
      badge: "Smoke Detail",
      imageSrc: "/images/gallery/sate-dan-asap-bakaran.jpg",
      imageAlt: "Placeholder foto sate bakar dengan asap malam hari",
      imageReady: false,
    },
    {
      title: "Kursi plastik dan circle malam",
      caption:
        "Slot suasana untuk menunjukkan meja, circle, dan ritme nongkrong yang jadi alasan orang betah lama.",
      badge: "Crowd Mood",
      imageSrc: "/images/gallery/circle-nongkrong-malam.jpg",
      imageAlt: "Placeholder suasana nongkrong malam di angkringan",
      imageReady: false,
    },
    {
      title: "Minuman hangat di bawah lampu jalan",
      caption:
        "Cocok untuk kopi jos, wedang jahe, atau momen tangan memegang gelas hangat dengan background city glow.",
      badge: "Warm Cup",
      imageSrc: "/images/gallery/minuman-hangat-lampu-jalan.jpg",
      imageAlt: "Placeholder minuman hangat di bawah lampu jalan",
      imageReady: false,
    },
    {
      title: "Sudut meja dan plating sederhana",
      caption:
        "Slot penutup untuk komposisi yang lebih tenang: meja, piring, sambal, dan tekstur kecil yang melengkapi cerita visual.",
      badge: "Table Detail",
      imageSrc: "/images/gallery/sudut-meja-dan-plating.jpg",
      imageAlt: "Placeholder sudut meja angkringan dengan plating sederhana",
      imageReady: false,
    },
  ] satisfies GalleryItem[],
  testimonials: [
    {
      quote: "Tempatnya murah tapi vibes-nya berasa seperti spot nongkrong yang sengaja didesain.",
      name: "Nama1",
      role: "",
    },
    {
      quote: "Kopi jos dan sate ususnya bikin pengen nambah. Cocok buat habis coding sampai malam.",
      name: "Nama2",
      role: "",
    },
    {
      quote: "Lampu gerobaknya keren, makanannya tetap merakyat. Pas buat nongkrong rame-rame.",
      name: "Nama3",
      role: "",
    },
    {
      quote: "Kalau cari tempat singgah malam yang nggak kaku, ini enak banget buat jadi langganan.",
      name: "Nama4",
      role: "",
    },
  ] satisfies TestimonialItem[],
  location: {
    address: "Jl. Gotong Royong Depan Apotek",
    city: "Sukadana, Cirebon",
    hours: "18.00 - 02.00",
    parking: "Motor mudah dan lega, mobil terbatas di pinggir jalan sekitar gerobak.",
    mapLabel: "Buka Google Maps",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.+Raya+Tengah+Kota+No.+18,+Cirebon",
  } satisfies LocationInfo,
  finalCta: {
    title: "Kalau lampu gerobaknya masih nyala, berarti kamu masih bisa mampir.",
    description:
      "Pesan dulu lewat WhatsApp atau langsung arahkan circle kamu ke lokasi malam ini.",
    primaryLabel: "Wa Sekarang",
    secondaryLabel: "Cek Lokasi",
    message: "Halo, saya mau pesan dan tanya lokasi Angkringan Pinggir Jalan.",
  },
  footer: {
    note: "copyright by zagoours",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "TikTok", href: "https://tiktok.com" },
      { label: "WhatsApp", href: "https://wa.me/6281234567890" },
    ] satisfies SocialLink[],
  },
} as const;

export function getMenuBySlug(slug: string) {
  return siteContent.menuItems.find((item) => item.slug === slug);
}
