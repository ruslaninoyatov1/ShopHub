export const categories = [
  {
    id: 1,
    name: "Telefonlar",
    slug: "telefonlar",
    description: "Flagman, o'rta toifa va kundalik smartfonlar bir joyda.",
    itemCount: "120+ mahsulot",
    accent: "from-sky-500/80 to-brand-600/85",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Noutbuklar",
    slug: "laptoplar",
    description: "Ish, o'qish va ijodiy vazifalar uchun kuchli modelllar.",
    itemCount: "80+ mahsulot",
    accent: "from-slate-500/80 to-night/85",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Uy uchun",
    slug: "uy-uchun",
    description: "Qulay turmush uchun foydali texnika va aqlli qurilmalar.",
    itemCount: "65+ mahsulot",
    accent: "from-amber-400/75 to-orange-500/85",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Moda",
    slug: "moda",
    description: "Kundalik, toza va zamonaviy uslub uchun saralangan kolleksiya.",
    itemCount: "140+ mahsulot",
    accent: "from-rose-400/75 to-fuchsia-500/85",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Kitoblar",
    slug: "kitoblar",
    description: "Biznes, dizayn, fikrlash va o'z ustida ishlash uchun tanlovlar.",
    itemCount: "50+ mahsulot",
    accent: "from-emerald-500/70 to-teal-700/85",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80"
  }
];

export const banners = [
  {
    id: 1,
    label: "Yangi banner",
    title: "Ishonchli tanlov, qulay xarid va zamonaviy savdo kayfiyati",
    subtitle:
      "ShopHub sizga mahsulotni tez topish, taqqoslash va ortiqcha bosqichlarsiz buyurtma qilish imkonini beradi.",
    highlights: ["Tez qidiruv", "Aniq narxlar", "Qulay checkout"],
    sideLabel: "Bugungi tavsiya",
    sideTitle: "Texnika va kundalik xarid bir joyda",
    sideText: "Saralangan bo'limlar va toza interfeys xaridni ancha yengillashtiradi.",
    cta: "Katalogni ko'rish",
    link: "/catalog",
    overlay: "from-night via-night/75 to-brand-700/50",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: 2,
    label: "Chegirmadagi tanlov",
    title: "Sevimli mahsulotlaringizni foydali narxda toping",
    subtitle:
      "Aksiya ichidagi texnika, uy jihozlari va kundalik kerakli mahsulotlar bilan xarid savatingizni tez to'ldiring.",
    highlights: ["Chegirma badge", "Tez tanlov", "Mobilga mos"],
    sideLabel: "Aksiyalar",
    sideTitle: "Saralangan takliflar har hafta yangilanadi",
    sideText: "Ko'zga tez tashlanadigan banner foydali mahsulotlarni birinchi ekranda ko'rsatadi.",
    cta: "Chegirmalarni ko'rish",
    link: "/catalog?sort=price-desc",
    overlay: "from-brand-700 via-brand-600/70 to-amber-500/45",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: 3,
    label: "Ro'yxatdan o'ting",
    title: "Savat va buyurtmalar uchun avval tizimga kiring",
    subtitle:
      "Endi mahsulotni savatga qo'shishdan oldin foydalanuvchi ro'yxatdan o'tgan va tizimga kirgan bo'lishi kerak.",
    highlights: ["Xavfsiz kirish", "Shaxsiy kabinet", "Buyurtma nazorati"],
    sideLabel: "Akkaunt",
    sideTitle: "Kabinet orqali savat va buyurtmalar boshqariladi",
    sideText: "Ro'yxatdan o'tish bir necha bosqichda yakunlanadi va xarid oqimini ancha ishonchli qiladi.",
    cta: "Akkaunt yaratish",
    link: "/register",
    overlay: "from-slate-950 via-slate-900/75 to-brand-700/45",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80"
  }
];

export const benefits = [
  {
    id: 1,
    title: "Tez va aniq yetkazib berish",
    description: "Toshkent bo'ylab tezkor jo'natish, viloyatlar uchun esa tartibli kuzatuv bilan yetkazish."
  },
  {
    id: 2,
    title: "Saralangan mahsulotlar",
    description: "Kartadagi tavsifdan tortib narxgacha hammasi aniq va tushunarli ko'rinishda beriladi."
  },
  {
    id: 3,
    title: "Mobil uchun qulay oqim",
    description: "Qidiruv, savat va checkout bir qo'lda boshqarishga mos, yengil ritmda ishlaydi."
  }
];

export const products = [
  {
    id: 101,
    slug: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    category: "telefonlar",
    price: 17990000,
    oldPrice: 19490000,
    shortDescription: "Titan korpus, kuchli chip va professional kamera imkoniyatlari.",
    description:
      "Yangi avlod iPhone yuqori unumdorlik, sifatli material va silliq iOS tajribasini bitta flagman qurilmada jamlaydi.",
    rating: 4.9,
    reviewCount: 124,
    stock: 14,
    featured: true,
    isNew: true,
    onSale: true,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1695667085732-2b8d3b5c0084?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      ["Ekran", "6.7 dyuym Super Retina XDR"],
      ["Protsessor", "A17 Pro"],
      ["Kamera", "48 MP + 12 MP + 12 MP"],
      ["Xotira", "256 GB"]
    ]
  },
  {
    id: 102,
    slug: "macbook-air-m3",
    name: "MacBook Air M3",
    brand: "Apple",
    category: "laptoplar",
    price: 18490000,
    oldPrice: 0,
    shortDescription: "Yengil korpus, jim ishlash va uzoq batareya quvvati.",
    description: "Ish, dizayn va kundalik vazifalar uchun muvozanatli, tezkor va nafis noutbuk.",
    rating: 4.8,
    reviewCount: 48,
    stock: 8,
    featured: true,
    isNew: true,
    onSale: false,
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      ["Chip", "Apple M3"],
      ["Operativ xotira", "16 GB"],
      ["SSD", "512 GB"],
      ["Batareya", "18 soatgacha"]
    ]
  },
  {
    id: 103,
    slug: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "uy-uchun",
    price: 4590000,
    oldPrice: 5190000,
    shortDescription: "Shovqinni kuchli kamaytiruvchi va tiniq ovoz beruvchi quloqchin.",
    description: "Musiqa, ish va safar payti qulay foydalanish uchun yuqori darajadagi simsiz quloqchin.",
    rating: 4.7,
    reviewCount: 77,
    stock: 21,
    featured: true,
    isNew: false,
    onSale: true,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      ["Turi", "Simsiz"],
      ["Shovqinni kamaytirish", "Faol ANC"],
      ["Batareya", "30 soat"],
      ["Ulanish", "Bluetooth 5.2"]
    ]
  },
  {
    id: 104,
    slug: "samsung-odyssey-g6",
    name: "Samsung Odyssey G6",
    brand: "Samsung",
    category: "uy-uchun",
    price: 6390000,
    oldPrice: 6990000,
    shortDescription: "240Hz chastotali, o'yin uchun tezkor va ravon monitor.",
    description: "O'yin va media tajribasini kuchaytiradigan keng ekranli va yuqori yangilanish tezligiga ega model.",
    rating: 4.6,
    reviewCount: 33,
    stock: 6,
    featured: false,
    isNew: true,
    onSale: true,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      ["Diagonal", "27 dyuym"],
      ["Yangilanish tezligi", "240 Hz"],
      ["Panel", "QHD"],
      ["Javob vaqti", "1 ms"]
    ]
  },
  {
    id: 105,
    slug: "uniqlo-overshirt",
    name: "Uniqlo Overshirt",
    brand: "Uniqlo",
    category: "moda",
    price: 690000,
    oldPrice: 790000,
    shortDescription: "Toza siluetli va kundalik kiyimlar bilan mos tushadigan ustki ko'ylak.",
    description: "Bahor va kuz fasllari uchun qulay, qatlamlab kiyishga mos bo'lgan zamonaviy model.",
    rating: 4.5,
    reviewCount: 19,
    stock: 27,
    featured: false,
    isNew: true,
    onSale: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      ["Material", "Paxta aralashmasi"],
      ["Bichim", "Erkin"],
      ["Rang", "Och bej"]
    ]
  },
  {
    id: 106,
    slug: "kindle-paperwhite",
    name: "Kindle Paperwhite",
    brand: "Amazon",
    category: "kitoblar",
    price: 2490000,
    oldPrice: 0,
    shortDescription: "Ko'zni charchatmaydigan ekran va juda uzoq batareya zaxirasi.",
    description: "Ko'p o'qiydiganlar uchun ixcham, yengil va kundalik foydalanishga qulay elektron kitob o'quvchisi.",
    rating: 4.8,
    reviewCount: 65,
    stock: 11,
    featured: false,
    isNew: false,
    onSale: false,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      ["Ekran", "6.8 dyuym"],
      ["Yoritish", "Iliq yorug'lik"],
      ["Batareya", "10 haftagacha"]
    ]
  },
  {
    id: 107,
    slug: "dyson-v15-detect",
    name: "Dyson V15 Detect",
    brand: "Dyson",
    category: "uy-uchun",
    price: 8990000,
    oldPrice: 9590000,
    shortDescription: "Aqlli sensorlar bilan jihozlangan, kuchli va qulay changyutgich.",
    description: "Uy tozaligini osonlashtiradigan, yengil boshqariladigan va yuqori quvvat beruvchi yuqori toifa model.",
    rating: 4.9,
    reviewCount: 28,
    stock: 4,
    featured: true,
    isNew: false,
    onSale: true,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      ["Quvvat", "230 AW"],
      ["Ishlash vaqti", "60 daqiqa"],
      ["Filtr", "HEPA"]
    ]
  },
  {
    id: 108,
    slug: "galaxy-s24-ultra",
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    category: "telefonlar",
    price: 16490000,
    oldPrice: 17990000,
    shortDescription: "Katta ekran, kuchli kamera va zamonaviy imkoniyatlarga ega flagman.",
    description: "Foto, video va kundalik ishlarni tez bajarish uchun yaratilgan kuchli Android smartfon.",
    rating: 4.8,
    reviewCount: 101,
    stock: 13,
    featured: true,
    isNew: true,
    onSale: true,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80"
    ],
    specs: [
      ["Ekran", "6.8 dyuym Dynamic AMOLED"],
      ["Kamera", "200 MP asosiy kamera"],
      ["Xotira", "12 GB / 256 GB"],
      ["Batareya", "5000 mA/soat"]
    ]
  }
];
