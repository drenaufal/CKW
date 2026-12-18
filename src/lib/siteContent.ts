export const CONTENT_LIMIT = 4000;

export type BilingualText = { id: string; en: string };
export type ContentFields = Record<string, BilingualText>;

function field(label: string, id: string, en: string) {
  return { label, defaultValue: { id, en } };
}

export const sitePages = {
  home: {
    label: "Beranda",
    path: "/",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Produsen Pasir Silika Premium',
        'Premium Silica Sand Manufacturer',
      ),
      title: field(
        "Judul halaman",
        'PT. Cempaga Karya Wijaya',
        'PT. Cempaga Karya Wijaya',
      ),
      description: field(
        "Deskripsi pembuka",
        'Perusahaan pengolahan pasir silika modern yang didirikan untuk memenuhi permintaan yang terus meningkat akan pasir silika berkualitas premium di seluruh Indonesia dan pasar internasional.',
        'PT. Cempaga Karya Wijaya is a modern silica sand processing company established to serve the growing demand for premium quality silica sand throughout Indonesia and international markets.',
      ),
      productsButton: field(
        "Tombol katalog",
        'Lihat Produk',
        'View Products',
      ),
      salesButton: field(
        "Tombol sales",
        'Hubungi Sales',
        'Contact Sales',
      ),
      capacityUnit: field(
        "Satuan kapasitas",
        'Bulan',
        'Month',
      ),
      processingLabel: field(
        "Label pemrosesan",
        'Pemerosesan',
        'Processing',
      ),
      portLabel: field(
        "Label jarak pelabuhan",
        'Ke Pelabuhan',
        'To Seaport',
      ),
      industryLabel: field(
        "Label jumlah sektor",
        'Sektor Industri',
        'Industry Sectors',
      ),
      overviewTitle: field(
        "Judul pengolahan mineral",
        'Pengolahan Mineral Terintegrasi',
        'Integrated Mineral Processing',
      ),
      overviewPlant: field(
        "Pengolahan mineral · pabrik",
        'Berlokasi strategis di Rembang, Jawa Tengah, pabrik pengolahan kami yang baru dibangun menggabungkan teknologi pencucian, pemurnian, pencampuran, dan pemisahan ukuran yang canggih.',
        'Strategically located in Rembang, Central Java, our newly built processing plant incorporates advanced washing, purification, blending, and size separation technologies.',
      ),
      overviewTeam: field(
        "Pengolahan mineral · tim",
        'Pabrik kami didirikan oleh tim manajemen berpengalaman dengan keahlian luas di bidang penambangan silika, pengolahan mineral, pemasaran domestik, dan ekspor internasional. Kombinasi pengetahuan teknis pengalaman operasional dan ini memungkinkan kami untuk secara konsisten memasok produk yang memenuhi persyaratan kualitas dari industri yang menuntut.',
        'Our plant has been established by an experienced management team with extensive expertise in silica mining, mineral processing, domestic marketing, and international exports. This combination of technical knowledge and operational experience enables us to consistently supply products that meet the quality requirements of demanding industries.',
      ),
      aboutButton: field(
        "Tombol tentang kami",
        'Pelajari Lebih Lanjut Tentang Kami',
        'Learn More About Us',
      ),
    },
  },
  about: {
    label: "Tentang Kami",
    path: "/about",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Profil & Landasan Perusahaan',
        'Corporate Identity & Values',
      ),
      title: field(
        "Judul halaman",
        'Tentang PT. Cempaga Karya Wijaya',
        'About PT. Cempaga Karya Wijaya',
      ),
      description: field(
        "Deskripsi pembuka",
        'Menghubungkan standar pengolahan mineral internasional dengan potensi sumber daya pasir silika Indonesia.',
        'Bridging international mineral processing standards with Indonesian natural silica resources.',
      ),
      overviewTitle: field(
        "Judul gambaran umum",
        'Gambaran Umum Perusahaan',
        'Company Overview',
      ),
      overviewCompany: field(
        "Gambaran umum · perusahaan",
        'PT. Cempaga Karya Wijaya adalah perusahaan pengolahan pasir silika modern yang didirikan untuk memenuhi permintaan yang terus meningkat akan pasir silika berkualitas premium di seluruh Indonesia dan pasar internasional.',
        'PT. Cempaga Karya Wijaya is a modern silica sand processing company established to serve the growing demand for premium quality silica sand throughout Indonesia and international markets.',
      ),
      overviewPlant: field(
        "Gambaran umum · pabrik",
        'Berlokasi strategis di Rembang, Jawa Tengah, pabrik pengolahan kami yang baru dibangun menggabungkan teknologi pencucian, pemurnian, pencampuran, dan pemisahan ukuran yang canggih dengan jaringan logistik yang efisien untuk menghasilkan produk pasir silika berkualitas tinggi bagi berbagai aplikasi industri.',
        'Located strategically in Rembang, Central Java, our newly constructed processing plant combines advanced washing, purification, blending, and sizing technology with an efficient logistics network to deliver high-quality silica sand products for various industrial applications.',
      ),
      overviewTeam: field(
        "Gambaran umum · tim",
        'Pabrik kami didirikan oleh tim manajemen berpengalaman dengan keahlian luas di bidang penambangan silika, pengolahan mineral, pemasaran domestik, dan ekspor internasional. Kombinasi pengetahuan teknis dan pengalaman operasional ini memungkinkan kami untuk secara konsisten memasok produk yang memenuhi persyaratan kualitas dari industri yang menuntut.',
        'Our plant has been established by an experienced management team with extensive expertise in silica mining, mineral processing, domestic marketing, and international exports. This combination of technical knowledge and operational experience enables us to consistently supply products that meet the quality requirements of demanding industries.',
      ),
      visionTitle: field(
        "Judul visi",
        'Visi Perusahaan',
        'Corporate Vision',
      ),
      vision: field(
        "Isi visi",
        'Menjadi produsen dan pemasok pasir silika olahan berkualitas premium terkemuka di Indonesia, yang dikenal karena keunggulan, inovasi, keberlanjutan, dan layanan yang andal di pasar domestik maupun internasional.',
        'To be Indonesia’s leading name in premium silica, setting the benchmark for quality, innovation, sustainability, and excellence.',
      ),
      missionTitle: field(
        "Judul misi",
        'Misi Perusahaan',
        'Mission',
      ),
      mission1: field(
        "Poin misi 1",
        'Menghasilkan produk pasir silika berkualitas tinggi yang secara konsisten memenuhi spesifikasi pelanggan.',
        'To produce high-quality silica sand products that consistently meet customer specifications.',
      ),
      mission2: field(
        "Poin misi 2",
        'Membangun kemitraan jangka panjang melalui pasokan yang andal, jaminan kualitas, dan layanan profesional.',
        'To establish long-term partnerships through reliable supply, quality assurance, and professional service.',
      ),
      mission3: field(
        "Poin misi 3",
        'Terus meningkatkan teknologi pengolahan dan efisiensi operasional.',
        'To continuously improve processing technology and operational efficiency.',
      ),
      mission4: field(
        "Poin misi 4",
        'Menciptakan nilai berkelanjutan bagi pelanggan, pemegang saham, karyawan, dan masyarakat sekitar.',
        'To create sustainable value for customers, shareholders, employees, and local communities.',
      ),
      mission5: field(
        "Poin misi 5",
        'Mendukung perkembangan industri Indonesia dengan menyediakan produk pasir silika kelas dunia.',
        'To support Indonesia’s industrial development by providing world-class silica sand products.',
      ),
      mission6: field(
        "Poin misi 6",
        'Memperluas keberadaan kami di pasar ekspor regional dan global.',
        'To expand our presence in regional and global export markets.',
      ),
      valuesTitle: field(
        "Judul nilai inti",
        'Nilai-Nilai Inti (Core Values)',
        'Our Core Values',
      ),
      valuesIntro: field(
        "Pengantar nilai inti",
        'PT. Cempaga Karya Wijaya berpegang teguh pada 7 nilai inti organisasi:',
        'PT. Cempaga Karya Wijaya firmly adheres to 7 organizational core values:',
      ),
      sustainabilityTitle: field(
        "Judul keberlanjutan",
        'Lingkungan, Keberlanjutan & Komitmen',
        'Environment, Sustainability & Commitment',
      ),
      sustainabilityIntro: field(
        "Pengantar keberlanjutan",
        'PT. Cempaga Karya Wijaya berkomitmen terhadap pengelolaan lingkungan yang bertanggung jawab dan operasional industri yang berkelanjutan.',
        'PT. Cempaga Karya Wijaya is committed to responsible environmental management and sustainable industrial operations.',
      ),
    },
  },
  location: {
    label: "Lokasi Strategis",
    path: "/strategic-location",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Keunggulan Geografis & Logistik',
        'Geographical & Logistics Advantage',
      ),
      title: field(
        "Judul halaman",
        'Lokasi Strategis',
        'Strategic Location',
      ),
      description: field(
        "Deskripsi pembuka",
        'PT. Cempaga Karya Wijaya memiliki lokasi yang sangat menguntungkan yang memberikan manfaat operasional dan logistik yang signifikan.',
        'PT. Cempaga Karya Wijaya enjoys a highly advantageous location that provides significant operational and logistical benefits.',
      ),
      plantTitle: field(
        "Judul lokasi pabrik",
        'Letak Pabrik Pengolahan',
        'Processing Plant Location',
      ),
      transport: field(
        "Penjelasan akses transportasi",
        'Lokasi strategis ini memungkinkan transportasi bahan baku yang efisien dari Kalimantan Tengah dan sekaligus menyediakan pendistribusian produk pasir silika jadi, yang ekonomis kepada pelanggan di seluruh Jawa dan tujuan ekspor luar negeri.',
        'This strategic location enables efficient transportation of raw materials from Central Kalimantan while providing economical distribution of finished silica sand products to customers throughout Java and overseas export destinations.',
      ),
      port: field(
        "Penjelasan akses pelabuhan",
        'Jarak yang dekat dengan Pelabuhan Rembang secara signifikan mengurangi biaya transportasi baik untuk bahan baku yang masuk maupun pengiriman ekspor keluar.',
        'The close proximity to Rembang Port significantly reduces transportation costs for both inbound raw materials and outbound export shipments.',
      ),
    },
  },
  operations: {
    label: "Operasi dan Fasilitas",
    path: "/operations",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Kapasitas Produksi & Fasilitas',
        'Production Capacity & Facilities',
      ),
      title: field(
        "Judul halaman",
        'Kapasitas Operasional & Fasilitas Pabrik',
        'Operational Capacity & Processing Facilities',
      ),
      description: field(
        "Deskripsi pembuka",
        'Fasilitas pabrik pengolahan PT. Cempaga Karya Wijaya telah dirancang untuk operasi yang efisien dan dapat diskalakan.',
        'The facility has been designed for efficient and scalable operations.',
      ),
      capacityTitle: field(
        "Judul kapasitas operasional",
        'Kapasitas Operasional',
        'Operational Capacity',
      ),
      capacityIntro: field(
        "Kapasitas operasional · paragraf 1",
        'Fasilitas ini telah dirancang untuk operasi yang efisien dan dapat diskalakan.',
        'This facility has been designed for efficient and scalable operations.',
      ),
      capacityDetails: field(
        "Kapasitas operasional · paragraf 2",
        'Dirancang untuk operasional berkepanjangan dengan sistem otomasi tinggi guna menjaga konsistensi spesifikasi kimia dan fisik setiap ton pasir silika yang diproduksi.',
        'Engineered for sustained operations with high-precision automation ensuring strict chemical and physical consistency across every ton produced.',
      ),
      facilitiesTitle: field(
        "Judul fasilitas pabrik",
        'Infrastruktur & Fasilitas Pabrik',
        'Plant Infrastructure & Facilities',
      ),
    },
  },
  products: {
    label: "Katalog Produk",
    path: "/products",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Katalog Pasir Silika Industri',
        'Industrial Quartz & Silica Catalog',
      ),
      title: field(
        "Judul halaman",
        'Katalog Pasir Silika Olahan',
        'Processed Silica Sand Catalog',
      ),
      description: field(
        "Deskripsi pembuka",
        'Tersedia beragam grade kemurnian tinggi dari kaca float, panel surya PV, pengecoran logam (foundry), hingga filtrasi air.',
        'Engineered high-purity grades for float glass, photovoltaic solar covers, foundry molds, and water filtration.',
      ),
    },
  },
  specifications: {
    label: "Spesifikasi Produk",
    path: "/products/specifications",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Produk & Kustomisasi Spesifikasi',
        'Products & Custom Specifications',
      ),
      title: field(
        "Judul halaman",
        'Produk & Kustomisasi Spesifikasi',
        'Products',
      ),
      description: field(
        "Deskripsi pembuka",
        'PT. Cempaga Karya Wijaya memasok pasir silika olahan yang disesuaikan secara khusus (tailor-made) dengan kebutuhan teknis industri pelanggan.',
        'PT. Cempaga Karya Wijaya supplies processed silica sand tailored to customer specifications for various industrial applications.',
      ),
      variantsTitle: field(
        "Judul varian produk",
        'Varian Produk',
        'Product Variants',
      ),
      customizationTitle: field(
        "Judul parameter kustomisasi",
        'Parameter Kustomisasi yang Dilayani',
        'Customization Parameters',
      ),
      consultationTitle: field(
        "Judul konsultasi",
        'Konsultasi Spesifikasi Khusus',
        'Custom Specification Consultation',
      ),
      consultationIntro: field(
        "Konsultasi · paragraf 1",
        'Butuh Spesifikasi Pasir Silika Khusus untuk Pabrik Anda?',
        'Require Tailored Silica Specifications for Your Plant?',
      ),
      consultationDetails: field(
        "Konsultasi · paragraf 2",
        'Tim teknis laboratorium dan manajemen operasional kami siap memformulasikan pasir silika dengan komposisi kimia (SiO2, Fe2O3), kurva ayakan mesh, kelembapan, dan kemasan sesuai standar pabrik Anda.',
        'Our laboratory and plant technical team are prepared to formulate silica sand matching your precise chemical compositions (SiO2, Fe2O3), mesh sieve curves, moisture thresholds, and packaging standards.',
      ),
    },
  },
  industries: {
    label: "Industri",
    path: "/industries",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Sektor Industri Manufaktur',
        'Manufacturing Industry Sectors',
      ),
      title: field(
        "Judul halaman",
        'Industri yang Kami Layani',
        'Industries We Serve',
      ),
      description: field(
        "Deskripsi pembuka",
        'Produk pasir silika kami mendukung berbagai industri manufaktur, termasuk:',
        'Our silica sand products support numerous manufacturing industries, including:',
      ),
      sectorsTitle: field(
        "Judul sektor industri",
        'Sektor Industri Manufaktur Strategis',
        'Strategic Manufacturing Sectors',
      ),
      sectorsIntro: field(
        "Pengantar sektor industri",
        'Produk pasir silika kami mendukung berbagai industri manufaktur, termasuk:',
        'Our silica sand products support numerous manufacturing industries, including:',
      ),
    },
  },
  logistics: {
    label: "Logistik dan Distribusi",
    path: "/logistics",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Logistik, Distribusi & Keunggulan Kompetitif',
        'Logistics, Distribution & Competitive Edge',
      ),
      title: field(
        "Judul halaman",
        'Logistik & Distribusi',
        'Logistics & Distribution',
      ),
      description: field(
        "Deskripsi pembuka",
        'Logistik yang efisien merupakan salah satu keunggulan kompetitif utama kami.',
        'Efficient logistics are one of our major competitive advantages.',
      ),
      supplyTitle: field(
        "Judul rantai pasok",
        'Manajemen Logistik & Rantai Pasok',
        'Logistics Management & Supply Chain',
      ),
      inbound: field(
        "Penjelasan pasokan hulu",
        'Pasir silika premium diangkut dari Kalimantan Tengah ke Pelabuhan Rembang berdasarkan perjanjian pasokan jangka panjang.',
        'Premium silica sand is transported from Central Kalimantan to Rembang Port under long-term supply arrangements.',
      ),
      overland: field(
        "Penjelasan pengiriman darat",
        'Produk dikirim melalui jalan darat menggunakan truk dengan kapasitas hingga 40 metrik ton langsung ke fasilitas pelanggan.',
        'Products are delivered by road using trucks with capacities of up to 40 metric tons directly to customer facilities.',
      ),
      export: field(
        "Penjelasan pengiriman ekspor",
        'Pengiriman ekspor juga dapat ditangani secara efisien melalui Pelabuhan Rembang terdekat, meminimalkan biaya transportasi darat.',
        'Export shipments can also be efficiently handled through nearby Rembang Port, minimizing inland transportation costs.',
      ),
      advantagesTitle: field(
        "Judul keunggulan kompetitif",
        'Keunggulan Kompetitif Kami',
        'Our Competitive Advantages',
      ),
    },
  },
  contact: {
    label: "Kontak",
    path: "/contact",
    fields: {
      eyebrow: field(
        "Label di atas judul",
        'Hubungi Tim Komersial',
        'Commercial Sales & RFQ',
      ),
      title: field(
        "Judul halaman",
        'Kontak & Permintaan Penawaran',
        'Contact & Commercial RFQ',
      ),
      description: field(
        "Deskripsi pembuka",
        'Dapatkan penawaran harga kompetitif, spesifikasi teknis ASTM, dan koordinasi sampel uji coba.',
        'Secure competitive volume quotations, ASTM specification sheets, and trial batch dispatch.',
      ),
      salesTitle: field(
        "Judul kontak komersial",
        'Kontak Komersial',
        'Direct Inquiry Desk',
      ),
      salesIntro: field(
        "Pengantar kontak komersial",
        'Konsultasikan kebutuhan pasir silika, spesifikasi mesh, jadwal pengiriman, atau permintaan Certificate of Analysis (COA) dengan sales engineer kami.',
        'Consult your silica specifications, required particle sizes, delivery timetables, or sample assay certificates directly with our sales desk.',
      ),
    },
  },
};

export type SitePage = keyof typeof sitePages;
export type SiteContent = Partial<Record<SitePage, ContentFields>>;

export function isSitePage(value: unknown): value is SitePage {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(sitePages, value);
}
