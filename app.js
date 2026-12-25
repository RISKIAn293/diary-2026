/* ==========================================================================
   DIARY 2026 — Interactive Curved-Curl E-Book Engine, Sketches, Audio & Sync
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'diary_2026_ebook_v18';
  const LEGACY_KEYS = [
    'diary_2026_ebook_v17',
    'diary_2026_ebook_v16',
    'diary_2026_ebook_v15',
    'diary_2026_ebook_v14',
    'diary_2026_ebook_v13',
    'diary_2026_ebook_v12',
    'diary_2026_ebook_v11',
    'diary_2026_ebook_v10',
    'diary_2026_ebook_v9',
    'diary_2026_ebook_v8',
    'diary_2026_ebook_v7',
    'diary_2026_ebook_v6',
    'diary_2026_ebook_v5',
    'diary_2026_ebook_v4',
    'diary_2026_ebook_v3',
    'diary_2026_ebook_v2',
    'diary_2026_book_v1',
  ];
  const PREFS_KEY = 'diary_2026_prefs_v1';
  const DRAFT_KEY = 'diary_2026_editor_draft_v1';

  const MOODS = [
    'Reflektif',
    'Tenang',
    'Bahagia',
    'Bersyukur',
    'Rindu',
    'Sedih',
    'Berharap',
  ];

  const FONT_SIZES = ['sm', 'md', 'lg', 'xl'];

  const THEME_PRESETS = [
    { id: 'linen', label: 'Kertas Siang', metaColor: '#f3ede2' },
    { id: 'sepia', label: 'Sepia Teduh', metaColor: '#efe2cb' },
    { id: 'crisp', label: 'Siang Terik', metaColor: '#faf8f3' },
    { id: 'lamp', label: 'Lampu Malam', metaColor: '#1a1511' },
  ];

  const EPILOGUE_POEM = {
    kicker: 'Epilog · Puisi Penutup 2026',
    title: 'Untukmu, Orang Terindah di Penghujung 2026',
    stanzas: [
      'Sebelum kamu singgah, tahun ini hanya kalender yang berjalan pelan,\nriuh di luar, namun menyimpan sunyi yang tak sempat kujelaskan.\nAku terlalu lama berdiri di pinggir cerita orang lain,\nsampai nyaris lupa bahwa dadaku sendiri juga berhak memiliki langit yang terang.',
      'Lalu Maret menghangatkan langkahku lewat tawa keluarga di usia dua puluh satu,\nApril mengajariku meletakkan beban lama dan berdamai dengan diriku,\ndan Agustus membuka kembali pintu rumah kedua yang selalu ramah.\nSemuanya ternyata sedang menyiapkan ruang paling lapang di hatiku—\nsebelum takdir mengetuk pelan membawa namamu.',
      'Oktober datang tanpa pernah kubuatkan rencana.\nDi sebuah ruang rapat yang ramai oleh suara,\npandanganku mendadak menemukan ketenangan pada satu senyum yang sederhana.\nDari satu keberanian kecil yang canggung untuk menyapa,\nhari-hari yang dulu pucat pelan-pelan menemukan kembali seluruh warnanya.',
      'Kita tidak pernah merangkai kisah yang serba megah.\nBahagiaku tumbuh dari hal-hal yang barangkali tak pernah kausadari:\nsuaramu di ujung telepon yang meredakan penat di penghujung malam,\nlayar gelap bioskop dan tawa kecil yang sedikit salah tingkah,\nhingga semangkuk bakso hangat di sudut meja sederhana\nyang diam-diam kuikat kuat di ingatan, agar tak pernah tercecer oleh waktu.',
      'Saat jeda sempat menarik jarak di antara langkah kita,\naku belajar satu arti cinta yang jauh lebih dewasa:\nbahwa menyayangimu dengan benar bukan soal memaksa tetap tinggal,\nmelainkan menghormati arahmu, menjaga batasmu dengan terhormat,\ndan menitipkan namamu paling tenang di sela doa-doa sunyi kepada langit.',
      'Lalu 1 Desember datang membawa sore menjelang magrib,\ndan dua baris pesan singkatmu kembali menyalakan nyala yang kukira hampir padam.\nHingga 6 Desember menjawab seluruh doa dengan cara yang paling manis:\nsebuah buket bunga yang terlalu besar untuk disembunyikan,\nbinar senyummu saat memeluk bunga pertama yang kuberikan,\nfilm tentang puncak gunung di layar gelap,\ndan sore di kedai kopi saat dua kata "aku diterima" akhirnya memberi nama pada kita.',
      'Selepas hari itu, aku belajar bahwa mencintai adalah pekerjaan seumur hidup.\nDi malam 20 Desember, bahkan dari kekeliruanku menyebut satu tanggal yang seharusnya kuingat,\naku belajar bahwa hal-hal kecil memiliki ruang yang teramat luas di hatimu.\nAku belajar meminta maaf tanpa gengsi,\nmenghargai ruangmu ketika hatimu butuh jeda sejenak,\ndan tidak pernah berhenti membenahi diri agar pantas menjaga kepercayaanmu.',
      'Kini aku mengerti mengapa orang terindah di tahun ini jatuh kepada kamu:\nbukan semata karena teduhnya matamu yang selalu meredakan riuh di kepalaku,\nbukan hanya karena senyum manismu atau ekspresi cemberutmu yang selalu menggemaskan,\nmelainkan karena kebaikan hatimu, kelembutan adabmu,\ndan caramu membuatku jatuh cinta berkali-kali pada orang yang sama setiap harinya.',
      'Maka, jika suatu hari kamu kembali membuka lembar-lembar indah buku ini, ketahuilah satu hal:\nbukan hanya senyum dan hangat 6 Desember yang nyata,\ntetapi juga seluruh kejujuran yang akhirnya menuntutku tumbuh jauh lebih dewasa.',
      'Tepat 21 Desember, kehangatan yang nyaman pelan-pelan berubah menjadi senyap.\nPeringatanmu yang dulu terlalu sering kuanggap lewat,\nkini pulang sebagai cermin paling jujur tentang kelalaianku sendiri—\nkesalahan yang tak sempat kutebus sebelum pintu perlahan tertutup.',
      'Dan 22 Desember mengajariku sisi cinta yang paling berat sekaligus paling terhormat:\nmelepaskan permata seindah dirimu tanpa amarah dan tanpa dendam,\nsembari tetap mendoakan langkahmu agar selalu bertumbuh dan bahagia.\nSebab bukankah melepaskan juga bagian dari cinta yang sebenarnya?\nKini kututup fase cinta masa remajaku di sini—dengan janji abadi untuk terus memperbaiki diri,\nterima kasih atas segala momen indah bersama Naila Salsabila Tanjung,\ndan maaf atas segalanya.',
      'Maka, untuk seluruh tahun 2026—terima kasih atas setiap rasa yang sempat singgah.\nTerima kasih untuk tawa yang memeluk, sunyi yang mendidik, dan air mata yang melunakkan hati;\nuntuk keluarga, rumah kedua KSE, setiap kenangan indah, dan setiap kehilangan yang mengajariku berdiri lagi.\nKujadikan semua ini bekal, doa, dan motivasi agar esok aku melangkah lebih bijak, lebih hangat, dan lebih kuat—\nbersyukur tanpa syarat atas siapa diriku hari ini, dan siap menyambut 2027 dengan hati yang lapang.',
    ],
    signature: '— Riski, dengan seluruh rasa syukur atas 2026',
  };

  const AUTHOR_QUOTES_COLLECTION = {
    kicker: 'Halaman Terakhir · Quotes & Syukur Riski',
    title: 'Yang Kupelajari dari 2026',
    paragraphs: [
      'Jika suatu hari aku kembali membuka seluruh halaman buku ini, aku ingin selalu bersyukur bahwa 2026 tidak pernah hadir dengan satu warna saja. Ada bulan-bulan yang sunyi dan datar di awal tahun yang mengajariku berhenti mengecilkan diri di dalam cerita orang lain—sampai akhirnya aku sadar bahwa hidupku sendiri juga pantas diperjuangkan, dirayakan, dan ditulis dengan jujur.',
      'Aku bersyukur atas tawa dan kebahagiaan yang pernah datang tanpa pamrih: tiga kue ulang tahun di usia dua puluh satu saat Idulfitri bersama keluarga dan kawan-kawan Divisi MC KSE, keberanian untuk berdamai dengan masa lalu di bulan April, kehangatan rumah kedua di KSE UINSU pada bulan Agustus, hingga hadirnya momen-momen manis di Oktober sampai awal Desember—tawa di ruang rapat, sambungan telepon malam, layar bioskop, semangkuk bakso hangat, buket bunga pertama, dan sore kedai kopi yang sempat memberi nama indah bagi sebuah harapan.',
      'Dan dengan dada yang lapang, aku juga belajar mensyukuri rasa sedih, kelalaian, dan perpisahan yang mengetuk di penghujung Desember. Malam 20 Desember mengingatkanku bahwa hal-hal kecil—bahkan satu tanggal—bisa memiliki ruang yang teramat besar di hati seseorang. Lalu 21 dan 22 Desember menjadi guru paling jujur dalam hidupku: bahwa mencintai tidak pernah cukup hanya disimpan di dalam niat, melainkan dibuktikan lewat kepekaan mendengarkan, kesungguhan memperbaiki diri, dan keberanian melepaskan dengan penuh hormat ketika jalan memang harus usai.',
      'Dari seluruh bahagia dan sedih sepanjang tahun ini, aku mengambil satu pegangan untuk melangkah ke 2027: jangan pernah membenci kenangan yang pernah membuatmu tersenyum, dan jangan pernah membiarkan penyesalan berubah menjadi alasan untuk berhenti bertumbuh. Biarkan rasa yang belum sepenuhnya reda bersemayam tenang sampai waktu mengikhlaskannya, sementara aku terus membenahi diri agar suatu hari nanti menjadi pribadi yang lebih matang, lebih lembut, lebih rendah hati, dan jauh lebih siap menjaga kebahagiaan.',
      'Terima kasih, 2026—untuk setiap syukur yang memenuhi dada, setiap bahagia yang mengajarkan cara menikmati hidup, setiap sedih yang mendewasakan jiwa, dan setiap pelajaran yang membentukku menjadi manusia yang lebih kuat. Aku tidak menutup tahun ini dengan rasa kalah; aku menutupnya dengan hati yang penuh syukur, kepala yang tegak, dan keyakinan bahwa perjalanan terbaikku baru akan dimulai.',
    ],
    signature: '— Riski Ananda · Terima kasih, 2026. Selamat datang, 2027.',
  };

  const MOOD_ARC_POINTS = [
    { x: 42, y: 118, month: 'Jan', mood: 'Sunyi', label: 'Prolog · Datar & Sepi', entryId: 'pembuka-2026' },
    { x: 70, y: 46, month: 'Mar', mood: 'Hangat', label: '29 Maret · Usia 21 & Tiga Kue', entryId: 'maret-ulang-tahun-2026' },
    { x: 98, y: 102, month: 'Apr', mood: 'Damai', label: 'April · Berdamai & Memilih Diri', entryId: 'april-2026' },
    { x: 126, y: 62, month: 'Agu', mood: 'Syukur', label: 'Agustus · Rumah KSE', entryId: 'agustus-2026' },
    { x: 154, y: 30, month: 'Okt', mood: 'Berbinar', label: 'Oktober · Ruang Rapat & Bakso', entryId: 'oktober-2026' },
    { x: 182, y: 94, month: 'Nov', mood: 'Jeda', label: 'Surat & Terima Kasih Oktober', entryId: 'untuk-kamu-2026' },
    { x: 210, y: 44, month: '1 Des', mood: 'Harapan', label: '1 Desember · Senja Magrib', entryId: 'desember-kesempatan-2026' },
    { x: 238, y: 20, month: '6 Des', mood: 'Berlabuh', label: '6 Des · Naila, Pelabuhanku', entryId: 'desember-pelabuhanku-2026' },
    { x: 266, y: 52, month: '20 Des', mood: 'Belajar', label: '20 Des · Tanggal & Orang Terindah', entryId: 'desember-20-2026' },
    { x: 294, y: 114, month: '21 Des', mood: 'Senyap', label: '21 Des · Hangat Menjadi Diam', entryId: 'desember-21-senyap-2026' },
    { x: 320, y: 90, month: '22 Des', mood: 'Ikhlas', label: '22–23 Des · Melepaskan & Bangkit', entryId: 'desember-22-melepaskan-2026' },
    { x: 346, y: 58, month: 'End', mood: 'Doa', label: 'The End 2026 · Bersatu dalam Doa', entryId: 'the-end-2026-doa' },
  ];

  const MONTHS_ID = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];

  const QUOTE_PRESETS = [
    {
      quote:
        'Beberapa rindu memang harus sembunyi-sembunyi. Bukan untuk disampaikan, hanya untuk dikirimkan lewat doa.',
      author: 'Fiersa Besari',
      book: 'Garis Waktu',
    },
    {
      quote:
        'Karena hati tak perlu memilih, ia selalu tahu ke mana harus berlabuh.',
      author: 'Dee Lestari',
      book: 'Perahu Kertas',
    },
    {
      quote:
        'Aku belajar bahwa kunci untuk bertahan hidup bukanlah selalu berpikir positif, tetapi mempunyai kemampuan untuk menerima.',
      author: 'Brian Khrisna',
      book: 'Seporsi Mie Ayam Sebelum Mati',
    },
    {
      quote:
        'Daun yang jatuh tak pernah membenci angin, dia membiarkan dirinya jatuh begitu saja. Tak melawan, mengikhlaskan semuanya.',
      author: 'Tere Liye',
      book: 'Daun yang Jatuh Tak Pernah Membenci Angin',
    },
    {
      quote:
        'Tak ada yang lebih tabah dari hujan bulan Juni, dirahasiakannya rintik rindunya kepada pohon berbunga itu.',
      author: 'Sapardi Djoko Damono',
      book: 'Hujan Bulan Juni',
    },
    {
      quote:
        'Orang boleh pandai setinggi langit, tapi selama ia tidak menulis, ia akan hilang di dalam masyarakat dan dari sejarah. Menulis adalah bekerja untuk keabadian.',
      author: 'Pramoedya Ananta Toer',
      book: 'Rumah Kaca',
    },
    {
      quote:
        'Cinta bukan melemahkan hati, bukan membawa putus asa, bukan menimbulkan tangis sedu sedan. Tetapi cinta menghidupkan pengharapan, menguatkan hati dalam perjuangan menempuh onak dan duri penghidupan.',
      author: 'Buya Hamka',
      book: 'Tenggelamnya Kapal Van Der Wijck',
    },
    {
      quote:
        'Saat kamu menginginkan sesuatu, seluruh alam semesta akan bersatu membantumu meraihnya.',
      author: 'Paulo Coelho',
      book: 'Sang Alkemis',
    },
  ];

  const SKETCH_PRESETS = [
    {
      alt: 'Sketsa duduk sendiri di tengah keramaian',
      src: 'illustrations/prolog-kesepian.jpg',
    },
    {
      alt: 'Sketsa menulis di meja kayu ditemani lampu belajar larut malam',
      src: 'illustrations/prolog-menulis-malam.jpg',
    },
    {
      alt: 'Sketsa kehangatan keluarga besar dan keponakan yang merayakan ulang tahun ke-21 di suasana Lebaran',
      src: 'illustrations/maret-ultah-keluarga.jpg',
    },
    {
      alt: 'Sketsa kebersamaan hangat keluarga kecil Divisi MC KSE merayakan ulang tahun bersama',
      src: 'illustrations/maret-kue-divisi-mc.jpg',
    },
    {
      alt: 'Sketsa jalan setapak dan daun gugur — belajar melangkah ringan',
      src: 'illustrations/april-melepaskan.jpg',
    },
    {
      alt: 'Sketsa jendela pagi yang terbuka, secangkir teh hangat, dan buku catatan kosong',
      src: 'illustrations/april-pagi-tenang.jpg',
    },
    {
      alt: 'Sketsa beranda kebersamaan rumah kedua KSE',
      src: 'illustrations/agustus-rumah-kse.jpg',
    },
    {
      alt: 'Sketsa senyum di ruang rapat PKSE',
      src: 'illustrations/oktober-pandangan-pertama.jpg',
    },
    {
      alt: 'Sketsa meja belajar dan panggilan telepon malam hujan',
      src: 'illustrations/oktober-telepon-malam.jpg',
    },
    {
      alt: 'Sketsa meja Bakso Masa Sekolah dan tiket bioskop',
      src: 'illustrations/oktober-bioskop-bakso.svg',
    },
    {
      alt: 'Sketsa rintik hujan di kaca jendela senja dan payung terlipat saat jeda',
      src: 'illustrations/oktober-hujan-jeda.jpg',
    },
    {
      alt: 'Sketsa buku diary terbuka dengan bunga kering dan pensil',
      src: 'illustrations/untuk-kamu-surat.jpg',
    },
    {
      alt: 'Sketsa bunga kering dan dedaunan Oktober yang dirawat di antara lembaran diary',
      src: 'illustrations/terima-kasih-bunga-kering.jpg',
    },
    {
      alt: 'Sketsa menatap senja dan bintang penuh harapan di Desember',
      src: 'illustrations/desember-harapan.jpg',
    },
    {
      alt: 'Sketsa sore menjelang magrib dan pesan yang menghidupkan kembali harapan',
      src: 'illustrations/desember-kesempatan-kembali.jpg',
    },
    {
      alt: 'Sketsa duduk berdampingan menonton film 3726 MDPL di ruang gelap bioskop',
      src: 'illustrations/desember-bioskop-3726.jpg',
    },
    {
      alt: 'Sketsa sore hangat di kedai kopi saat memberanikan diri mengutarakan perasaan',
      src: 'illustrations/desember-kedai-kopi-sore.jpg',
    },
    {
      alt: 'Sketsa buket bunga yang terlalu besar untuk disembunyikan, dua cangkir kopi, dan tiket bioskop di sore 6 Desember',
      src: 'illustrations/desember-buket-kopi.jpg',
    },
    {
      alt: 'Sketsa buku diary terbuka, pena, kalender 6 Desember, dan jendela bintang menuju 2027',
      src: 'illustrations/desember-syukur-2026.svg',
    },
    {
      alt: 'Sketsa perahu layar yang akhirnya berlabuh tenang di pelabuhan senja bersama rumah hangat di tepian',
      src: 'illustrations/desember-pelabuhanku.jpg',
    },
    {
      alt: 'Sketsa rumah kayu hangat berlentera di tepi dermaga tenang tempat perahu layar berlabuh',
      src: 'illustrations/desember-rumah-pelabuhan.svg',
    },
    {
      alt: 'Sketsa dua insan berjalan beriringan di jalan setapak pepohonan yang teduh penuh syukur',
      src: 'illustrations/desember-takdir-bersama.jpg',
    },
    {
      alt: 'Sketsa meja tulis malam yang hening dengan kalender meja dilingkari pensil, diary terbuka, pena, dan cangkir hangat',
      src: 'illustrations/desember-20-kalender-malam.jpg',
    },
    {
      alt: 'Sketsa dua langkah yang berjalan beriringan menyusuri jalan senja menuju cakrawala baru',
      src: 'illustrations/akhir-2026-jalan-berdua.jpg',
    },
    {
      alt: 'Sketsa buku diary yang tertutup tenang di samping lentera hangat dan langit berbintang menjelang 2027',
      src: 'illustrations/akhir-2026-lentera-2027.jpg',
    },
    {
      alt: 'Sketsa duduk sunyi di meja belajar menatap layar ponsel yang hening di malam 21 Desember',
      src: 'illustrations/desember-21-senyap-layar.jpg',
    },
    {
      alt: 'Sketsa dua cangkir kopi yang perlahan mendingin di samping buku diary terbuka dan pena yang terdiam',
      src: 'illustrations/desember-21-kopi-dingin.jpg',
    },
    {
      alt: 'Sketsa punggung seorang pemuda berdiri sunyi di tepi jendela malam yang dibasahi gerimis',
      src: 'illustrations/desember-21-cermin-penyesalan.jpg',
    },
    {
      alt: 'Sketsa dua telapak tangan yang terbuka tenang melepaskan permata indah dan kelopak bunga ke langit senja',
      src: 'illustrations/desember-22-melepaskan-permata.jpg',
    },
    {
      alt: 'Sketsa seorang pemuda berdiri tenang di ujung dermaga senja menyaksikan perahu kecil berlayar menjauh',
      src: 'illustrations/desember-22-dermaga-sunyi.jpg',
    },
    {
      alt: 'Sketsa seorang pemuda berjalan mantap di jalan setapak pepohonan pagi membawa buku diary tertutup',
      src: 'illustrations/desember-22-melangkah-tumbuh.jpg',
    },
    {
      alt: 'Sketsa buku diary tebal yang tertutup tenang di meja kayu dengan setangkai bunga kering dan jendela malam berbintang',
      src: 'illustrations/desember-22-janji-abadi.jpg',
    },
  ];

  const AMBIENT_SUITES = [
    {
      id: 'sunyi',
      title: 'Hujan Sunyi',
      subtitle: 'Prolog & April · Reflektif (Dm)',
      bpm: 62,
      bars: [
        {
          pad: [50, 57, 64],
          arp: [38, 45, 50, 53, 57, 64, 57, 53],
          melody: [69, null, null, 65, null, 64, null, null],
        },
        {
          pad: [46, 53, 62],
          arp: [46, 53, 58, 62, 65, 62, 58, 53],
          melody: [62, null, 65, null, 69, null, 65, null],
        },
        {
          pad: [43, 50, 58],
          arp: [43, 50, 55, 58, 62, 58, 55, 50],
          melody: [67, null, null, 65, null, 62, null, null],
        },
        {
          pad: [45, 52, 57],
          arp: [45, 52, 57, 62, 61, 57, 52, 45],
          melody: [64, null, null, 62, null, 61, null, null],
        },
      ],
    },
    {
      id: 'hangat',
      title: 'Pulang ke Rumah',
      subtitle: 'Agustus · Rumah KSE (G)',
      bpm: 70,
      bars: [
        {
          pad: [43, 50, 59],
          arp: [43, 50, 55, 57, 59, 62, 59, 55],
          melody: [71, null, 69, null, 67, null, 62, null],
        },
        {
          pad: [40, 47, 55],
          arp: [40, 47, 52, 55, 59, 62, 59, 55],
          melody: [67, null, null, 69, null, 71, null, null],
        },
        {
          pad: [48, 55, 62],
          arp: [48, 55, 60, 62, 64, 67, 64, 60],
          melody: [74, null, 71, null, 69, null, 67, null],
        },
        {
          pad: [50, 57, 62],
          arp: [50, 57, 62, 66, 69, 66, 62, 57],
          melody: [69, null, null, 66, null, 67, null, null],
        },
      ],
    },
    {
      id: 'senyum',
      title: 'Warna Oktober',
      subtitle: 'Oktober · Jatuh Cinta & Bakso (C)',
      bpm: 74,
      bars: [
        {
          pad: [48, 55, 64],
          arp: [48, 55, 60, 64, 67, 64, 60, 55],
          melody: [72, null, 71, null, 67, null, 64, null],
        },
        {
          pad: [47, 55, 62],
          arp: [47, 55, 59, 62, 67, 62, 59, 55],
          melody: [67, null, 69, null, 71, null, 67, null],
        },
        {
          pad: [45, 52, 60],
          arp: [45, 52, 57, 60, 64, 60, 57, 52],
          melody: [72, null, null, 74, null, 76, null, null],
        },
        {
          pad: [41, 48, 57],
          arp: [41, 48, 53, 57, 60, 55, 60, 62],
          melody: [74, null, 72, null, 71, null, 67, null],
        },
      ],
    },
    {
      id: 'rindu',
      title: 'Doa di Malam Desember',
      subtitle: 'Surat, Terima Kasih & Desember (Em)',
      bpm: 60,
      bars: [
        {
          pad: [40, 47, 54],
          arp: [40, 47, 52, 54, 55, 59, 55, 52],
          melody: [71, null, null, 67, null, 66, null, null],
        },
        {
          pad: [48, 55, 59],
          arp: [48, 55, 59, 60, 64, 60, 59, 55],
          melody: [64, null, 67, null, 71, null, 67, null],
        },
        {
          pad: [43, 50, 59],
          arp: [43, 50, 55, 59, 62, 66, 62, 59],
          melody: [74, null, null, 71, null, 69, null, null],
        },
        {
          pad: [42, 50, 57],
          arp: [42, 50, 54, 57, 62, 64, 62, 57],
          melody: [66, null, 67, null, 69, null, 66, null],
        },
      ],
    },
    {
      id: 'harapan',
      title: 'Cahaya Sore Magrib',
      subtitle: '1 Desember · Kesempatan Baru (F)',
      bpm: 76,
      bars: [
        {
          pad: [41, 48, 57],
          arp: [41, 48, 53, 55, 57, 60, 64, 60],
          melody: [72, null, 74, null, 76, null, 72, null],
        },
        {
          pad: [40, 48, 55],
          arp: [40, 48, 52, 55, 60, 64, 60, 55],
          melody: [79, null, 76, null, 74, null, 72, null],
        },
        {
          pad: [50, 57, 64],
          arp: [50, 57, 60, 64, 65, 69, 65, 60],
          melody: [77, null, null, 76, null, 74, null, 72],
        },
        {
          pad: [46, 53, 62],
          arp: [46, 53, 58, 62, 48, 55, 58, 60],
          melody: [74, null, 72, null, 70, null, 69, null],
        },
      ],
    },
  ];

  const CHAPTER_SUITE_MAP = {
    'pembuka-2026': 'sunyi',
    'maret-ulang-tahun-2026': 'hangat',
    'april-2026': 'sunyi',
    'agustus-2026': 'hangat',
    'oktober-2026': 'senyum',
    'untuk-kamu-2026': 'rindu',
    'terima-kasih-oktober-2026': 'rindu',
    'desember-2026': 'rindu',
    'desember-kesempatan-2026': 'harapan',
    'desember-pelabuhanku-2026': 'harapan',
    'desember-20-2026': 'rindu',
    'orang-terindah-2026': 'harapan',
    'akhir-2026-kita-ke-sana': 'harapan',
    'desember-21-senyap-2026': 'rindu',
    'desember-22-melepaskan-2026': 'sunyi',
    'desember-23-penutup-2026': 'harapan',
    'the-end-2026-doa': 'sunyi',
  };

  const CURATED_EMBED_TRACKS = [
    {
      chapter: 'Prolog',
      title: 'Runtuh',
      artist: 'Feby Putri & Fiersa Besari',
      url: 'https://open.spotify.com/track/6Hii26x3qDErVitnGW8QtO',
    },
    {
      chapter: 'Prolog · Refleksi',
      title: 'Evaluasi',
      artist: 'Hindia',
      url: 'https://open.spotify.com/track/2dIBMHByUGcNPzmYBJ6OAj',
    },
    {
      chapter: 'April',
      title: 'April',
      artist: 'Fiersa Besari',
      url: 'https://open.spotify.com/track/7EKVLdKEBOhOzSJ2VXQenv',
    },
    {
      chapter: 'Agustus · KSE',
      title: 'Yang Patah Tumbuh, Yang Hilang Berganti',
      artist: 'Banda Neira',
      url: 'https://open.spotify.com/track/6Rd4ep779v8CjlFVhaHrNX',
    },
    {
      chapter: 'Oktober · Surat',
      title: 'Hati-Hati di Jalan',
      artist: 'Tulus',
      url: 'https://open.spotify.com/track/2hHeGD57S0BcopfVcmehdl',
    },
    {
      chapter: 'Piano · Oktober & Des',
      title: 'River Flows in You',
      artist: 'Yiruma (Piano)',
      url: 'https://open.spotify.com/track/64rL48E6xWMIXdpcFDEiB8',
    },
    {
      chapter: 'Bab 8 · Kesempatan',
      title: 'Nuvole Bianche',
      artist: 'Ludovico Einaudi (Piano)',
      url: 'https://open.spotify.com/track/3weNRklvdqb4Rr5MhKBR3D',
    },
  ];

  const LOCAL_CHAPTER_SLOTS = [
    { id: 'pembuka-2026', label: 'Bab 1 · Prolog' },
    { id: 'maret-ulang-tahun-2026', label: 'Bab 2 · 29 Maret (Usia 21)' },
    { id: 'april-2026', label: 'Bab 3 · April' },
    { id: 'agustus-2026', label: 'Bab 4 · Agustus (KSE)' },
    { id: 'oktober-awal', label: 'Bab 5 · Oktober (Awal & Kencan)' },
    { id: 'oktober-telepon', label: 'Bab 5 · Oktober (Telepon Malam)' },
    { id: 'oktober-jeda', label: 'Bab 5 · Oktober (Kisah Singkat)' },
    { id: 'untuk-kamu-2026', label: 'Bab 6 · Surat Untuk Kamu' },
    { id: 'terima-kasih-oktober-2026', label: 'Bab 7 · Terima Kasih, Oktober' },
    { id: 'desember-2026', label: 'Bab 8 · Desember' },
    { id: 'desember-kesempatan-2026', label: 'Bab 9 · 1 Des Kesempatan' },
    { id: 'desember-pelabuhanku-2026', label: 'Bab 10 · 6 Des Pelabuhanku' },
    { id: 'akhir-2026-kita-ke-sana', label: 'Bab 11 · Harapan 2026 (Kita Ke Sana)' },
    { id: 'desember-20-2026', label: 'Bab 12 · 20 Desember' },
    { id: 'orang-terindah-2026', label: 'Bab 13 · Orang Terindah' },
    { id: 'desember-21-senyap-2026', label: 'Bab 14 · 21 Des Senyap' },
    { id: 'desember-22-melepaskan-2026', label: 'Bab 15 · 22 Des Melepaskan' },
    { id: 'desember-23-penutup-2026', label: 'Bab 16 · 23 Des Penutup Resmi' },
    { id: 'the-end-2026-doa', label: 'Bab 17 · The End 2026 (Doa)' },
    { id: 'puisi-penutup', label: 'Epilog · Puisi Penutup' },
    { id: 'umum', label: 'Semua Bab (Cadangan)' },
  ];

  const LOCAL_TRACK_RULES = [
    {
      slot: 'puisi-penutup',
      titles: [
        'masa ini nanti',
        'masa indah lainnnya',
        'masa indah lainnya',
      ],
      artists: [],
    },
    {
      slot: 'akhir-2026-kita-ke-sana',
      titles: [
        'kita ke sana',
        'kita kesana',
      ],
      artists: [],
    },
    {
      slot: 'desember-21-senyap-2026',
      titles: [
        'aku yang salah',
        'pesan terakhir',
        'bertahan terluka',
        'sisa rasa',
        'the scientist',
      ],
      artists: [],
    },
    {
      slot: 'the-end-2026-doa',
      titles: [
        'yura yunita',
        'sorai',
        'gala bunga matahari',
        'cahaya',
      ],
      artists: ['yura yunita'],
    },
    {
      slot: 'desember-23-penutup-2026',
      titles: [
        'yang patah tumbuh',
        'untungnya hidup harus tetap berjalan',
        'diri',
        'gonna live forever in me',
        'everglow',
      ],
      artists: [],
    },
    {
      slot: 'desember-22-melepaskan-2026',
      titles: [
        'usai',
        'pilihan yang terbaik',
        'hati hati di jalan',
        'let her go',
        'gonna live forever in me',
        'back to december',
      ],
      artists: [],
    },
    {
      slot: 'pembuka-2026',
      titles: [
        'perayaan mati rasa',
        'untungnya hidup harus tetap berjalan',
        'diri',
        'bila',
        'runtuh',
        'evaluasi',
        'secukupnya',
        'pilu membiru',
        'satu satu',
        'aku tenang',
        'kiss the rain',
        'berdistraksi',
        'sparks',
        'what was i made for',
        'anchor',
        'stop this train',
      ],
      artists: [
        'feby putri',
        'hindia',
        'idgitaf',
        'danilla',
        'billie eilish',
        'novo amor',
      ],
    },
    {
      slot: 'maret-ulang-tahun-2026',
      titles: [
        'semua aku dirayakan',
        'bertaut',
        'manusia kuat',
        'home',
        'castle on the hill',
      ],
      artists: ['phillip phillips'],
    },
    {
      slot: 'april-2026',
      titles: [
        'april',
        'pamit',
        'mesin waktu',
        'let it go',
        'happier',
        'easy on me',
        'mengudara',
      ],
      artists: ['mahalini', 'budi doremi', 'james bay', 'passenger', 'adele'],
    },
    {
      slot: 'agustus-2026',
      titles: [
        'rumah',
        'kembali pulang',
        'lihat kebunku',
        'taman bunga',
        'bahagia lagi',
        'zona nyaman',
        'kota',
        'one summer',
        'somewhere only we know',
      ],
      artists: ['fourtwnty', 'dere', 'keane', 'suara kayu'],
    },
    {
      slot: 'oktober-awal',
      titles: [
        'pesona sederhana',
        'penjaga hati',
        'lesung pipi',
        'komang',
        'dari planet lain',
        'interaksi',
        'dari mata',
        'teman bahagia',
        'tunggu apa lag',
        'tunggu apa lagi',
        'jatuh suka',
        'siapkah kau',
        'menuju senja',
        'penantian berharga',
        'summer',
        'until i found you',
        'golden hour',
      ],
      artists: ['hivi', 'stephen sanchez', 'jvke', 'raim laode', 'jaz'],
    },
    {
      slot: 'oktober-telepon',
      titles: [
        'nyaman',
        'bergema sampai selamanya',
        'mengenal lebih jauh',
        'mesra mesraannya kecil kecilan dulu',
        'to the bone',
        'untuk perempuan',
        'dalam pelukan',
        'adelaide sky',
        'best part',
        'nothing',
      ],
      artists: ['payung teduh', 'daniel caesar', 'bruno major'],
    },
    {
      slot: 'oktober-jeda',
      titles: [
        'apa mungkin',
        'kata mereka ini berlebihan',
        'bohongi hati',
        'tak ada ujungnya',
        'tak dianggap',
        'rumah singgah',
        'asing',
        'lampu kuning',
        'lantas',
        'merasa indah',
        'waktu yang salah',
        'celengan rindu',
        'taruh',
        'the night we met',
        'all i want',
        'mr loverman',
      ],
      artists: ['lord huron', 'kodaline', 'ricky montgomery', 'juicy luicy'],
    },
    {
      slot: 'untuk-kamu-2026',
      titles: [
        'surat cinta untuk starla',
        'sedikit lebih lama',
        'peri cintaku',
        'monokrom',
        'sesuatu di jogja',
        'senja di jakarta',
        'river flows in you',
        'pluto projector',
      ],
      artists: ['adhitia sofyan', 'yiruma', 'rex orange county'],
    },
    {
      slot: 'orang-terindah-2026',
      titles: [
        'bukti',
        'cinta luar biasa',
        'anugerah terindah yang pernah kumiliki',
        'you are the reason',
      ],
      artists: ['calum scott'],
    },
    {
      slot: 'terima-kasih-oktober-2026',
      titles: [
        'anugerah terindah',
        'sang dewi',
        'kenangan manis',
        'everglow',
        'photograph',
        'merry christmas mr lawrence',
      ],
      artists: ['sakamoto'],
    },
    {
      slot: 'desember-20-2026',
      titles: [
        'amin paling serius',
        'teman hidup',
        'janji setia',
        'sampai jadi debu',
        'pelukku untuk pelikmu',
      ],
      artists: [],
    },
    {
      slot: 'desember-2026',
      titles: [
        'kota ini tak sama tanpamu',
        'hanya rindu',
        'kisah sempurna',
        'desember',
        'december',
        'rehat',
        'terbuang dalam waktu',
        'berdua saja',
      ],
      artists: [
        'efek rumah kaca',
        'kunto aji',
        'barasuara',
        'banda neira',
        'neck deep',
      ],
    },
    {
      slot: 'desember-kesempatan-2026',
      titles: [
        'salahi aku',
        'ku jatuh cinta lagi',
        'berharap pada timur',
        'pelangi',
        'seberapa pantas',
        'nuvole bianche',
        'una mattina',
        'seasons',
        'understand',
      ],
      artists: [
        'sheila on 7',
        'einaudi',
        'wave to earth',
        'keshi',
      ],
    },
    {
      slot: 'desember-pelabuhanku-2026',
      titles: [
        'bermuara',
        'kesempurnaan cinta',
        'pilihanku',
        'daylight',
      ],
      artists: [
        'maliq',
        'rizky febian',
      ],
    },
  ];

  const seedBook = window.DIARY_SEED_DATA || {
    bookTitle: 'DIARY 2026',
    edition: 'Edisi Memoar Pribadi',
    subtitle:
      'Tentang tahun yang terasa hambar, perjalanan untuk menemukan diri sendiri, dan seseorang yang tanpa sengaja menjadi warna paling indah.',
    author: 'Riski',
    entries: [],
  };

  const state = {
    book: cloneData(seedBook),
    isOpen: false,
    isCoverAnimating: false,
    isFlipping: false,
    pendingFlipTarget: null,
    animRafId: null,
    lastRibbonKey: '',
    bookmarkSaveTimer: null,
    paperNoiseBuffer: null,
    pages: [],
    entryStartPages: {},
    currentPageIndex: 0,
    activeMoodFilter: 'Semua',
    searchQuery: '',
    editingId: null,
    serverAvailable: false,
    theme: 'linen',
    fontSize: 'md',
    soundEnabled: true,
    audioCtx: null,
    musicPanelOpen: false,
    musicTab: 'local',
    hasSavedMusicTabPref: false,
    ambientPlaying: false,
    ambientSuiteId: 'sunyi',
    ambientAutoFollow: true,
    ambientVolume: 0.45,
    rainEnabled: false,
    embedUrl: '',
    embedLabel: '',
    ambientEngine: null,
    localTracks: [],
    localSource: '',
    localPlaying: false,
    localCurrentTrackId: null,
    localMp3Volume: 0.6,
    localAutoFollow: true,
    localSlotFilter: 'all',
    localSearchQuery: '',
    localShuffle: false,
    localRepeatOne: false,
    localEditingTrackId: null,
    localCollapsedGroups: {},
    localSlotOverrides: {},
    localUserPaused: false,
    localErrorToastShown: false,
    localServerBlocked: false,
    localObjectUrls: [],
    localDecks: null,
    localActiveDeck: 0,
    localCrossfadeRaf: null,
    resetArmed: false,
    toastTimer: null,
    atmosphereEnabled: true,
    atmosphereSeason: 'sunyi',
    atmosphereRafId: null,
    giftMode: false,
    giftUrlForced: false,
    pinHash: '',
    coverUnlockedThisSession: false,
    pendingUnlockAction: null,
    lastReadPageIndex: 0,
    lastReadLabel: '',
    deskMoodBackdrop: 'prolog',
    lightboxEntryId: null,
    sleepTimerMinutes: 0,
    sleepTimerEndsAt: 0,
    sleepTimerInterval: null,
    sleepFadeRaf: null,
    giftWhatsappOverride: '',
    replyModalIndex: 0,
    replyModalNewArrival: false,
    replyDeleteArmed: false,
    lastPaginatedWidth: 0,
    lastPaginatedHeight: 0,
    hasReachedBookEnd: false,
    recapCinemaOpen: false,
  };

  // DOM References
  const el = {
    html: document.documentElement,
    coverBookCard: document.getElementById('cover-book-card'),
    coverStats: document.getElementById('cover-stats'),
    coverSubtitle: document.getElementById('cover-subtitle'),
    coverInnerPageSlot: document.getElementById('cover-inner-page-slot'),
    coverActions: document.getElementById('cover-actions'),
    pageNav: document.getElementById('page-nav'),
    bookView: document.getElementById('book-view'),
    bookShell: document.getElementById('book-shell'),
    bookSpread: document.getElementById('book-spread'),
    ribbonTabs: document.getElementById('ribbon-tabs'),

    pageLeft: document.getElementById('page-left'),
    leftHeadChapter: document.getElementById('left-head-chapter'),
    leftHeadDate: document.getElementById('left-head-date'),
    leftBody: document.getElementById('left-page-body'),
    leftFootNum: document.getElementById('left-foot-num'),
    leftFootActions: document.getElementById('left-foot-actions'),
    leftCornerCurl: document.getElementById('left-corner-curl'),

    pageRight: document.getElementById('page-right'),
    rightHeadChapter: document.getElementById('right-head-chapter'),
    rightHeadDate: document.getElementById('right-head-date'),
    rightBody: document.getElementById('right-page-body'),
    rightFootNum: document.getElementById('right-foot-num'),
    rightFootActions: document.getElementById('right-foot-actions'),
    rightCornerCurl: document.getElementById('right-corner-curl'),

    spineOverlay: document.getElementById('spine-overlay'),
    curlStage: document.getElementById('curl-stage'),
    curlUnderPage: document.getElementById('curl-under-page'),
    curlUnderContent: document.getElementById('curl-under-content'),
    curlUnderShadow: document.getElementById('curl-under-shadow'),
    curlFlapWrap: document.getElementById('curl-flap-wrap'),
    curlFlap: document.getElementById('curl-flap'),
    curlFlapContent: document.getElementById('curl-flap-content'),
    curlFlapCylinder: document.getElementById('curl-flap-cylinder'),

    pageIndicator: document.getElementById('page-indicator'),
    btnPrevPage: document.getElementById('btn-prev-page'),
    btnNextPage: document.getElementById('btn-next-page'),

    btnCoverToggle: document.getElementById('btn-cover-toggle'),
    btnOpenBook: document.getElementById('btn-open-book'),
    btnResumeReading: document.getElementById('btn-resume-reading'),
    resumeReadingLabel: document.getElementById('resume-reading-label'),
    btnCoverWrite: document.getElementById('btn-cover-write'),
    btnCoverRecap: document.getElementById('btn-cover-recap'),
    btnRecapCinema: document.getElementById('btn-recap-cinema'),
    recapCinemaOverlay: document.getElementById('recap-cinema-overlay'),
    btnCloseRecap: document.getElementById('btn-close-recap'),
    recapVideo: document.getElementById('recap-video'),
    recapPlayOverlay: document.getElementById('recap-play-overlay'),
    recapOverlayNote: document.getElementById('recap-overlay-note'),
    btnRecapStart: document.getElementById('btn-recap-start'),
    recapChapters: document.getElementById('recap-chapters'),
    btnDownloadRecap: document.getElementById('btn-download-recap'),
    btnRecapBack: document.getElementById('btn-recap-back'),
    btnToc: document.getElementById('btn-toc'),
    btnCloseToc: document.getElementById('btn-close-toc'),
    tocDrawer: document.getElementById('toc-drawer'),
    tocBackdrop: document.getElementById('toc-backdrop'),
    tocSearchInput: document.getElementById('toc-search-input'),
    tocMoodFilters: document.getElementById('toc-mood-filters'),
    tocList: document.getElementById('toc-list'),

    btnFontDec: document.getElementById('btn-font-dec'),
    btnFontInc: document.getElementById('btn-font-inc'),
    btnSound: document.getElementById('btn-sound'),
    soundLabel: document.getElementById('sound-label'),
    btnTheme: document.getElementById('btn-theme'),
    themeLabel: document.getElementById('theme-label'),
    btnExportMd: document.getElementById('btn-export-md'),
    importMdInput: document.getElementById('import-md-input'),
    btnResetSeed: document.getElementById('btn-reset-seed'),
    btnNewEntry: document.getElementById('btn-new-entry'),

    syncStatus: document.getElementById('sync-status'),
    syncLabel: document.getElementById('sync-label'),

    editorModal: document.getElementById('editor-modal'),
    editorForm: document.getElementById('editor-form'),
    editorKicker: document.getElementById('editor-kicker'),
    editorModalTitle: document.getElementById('editor-modal-title'),
    inputTitle: document.getElementById('input-title'),
    inputDate: document.getElementById('input-date'),
    inputChapter: document.getElementById('input-chapter'),
    moodPicker: document.getElementById('mood-picker'),
    quotePresetSelect: document.getElementById('quote-preset-select'),
    btnInsertQuote: document.getElementById('btn-insert-quote'),
    sketchPresetSelect: document.getElementById('sketch-preset-select'),
    btnInsertSketch: document.getElementById('btn-insert-sketch'),
    photoPresetSelect: document.getElementById('photo-preset-select'),
    photoStyleSelect: document.getElementById('photo-style-select'),
    photoCaptionInput: document.getElementById('photo-caption-input'),
    btnInsertPhotoPreset: document.getElementById('btn-insert-photo-preset'),
    photoUploadInput: document.getElementById('photo-upload-input'),
    inputContent: document.getElementById('input-content'),
    editorWordCount: document.getElementById('editor-word-count'),
    btnCloseEditor: document.getElementById('btn-close-editor'),
    btnCancelEditor: document.getElementById('btn-cancel-editor'),
    deleteConfirmGroup: document.getElementById('delete-confirm-group'),
    btnDeleteEntry: document.getElementById('btn-delete-entry'),
    deleteConfirmStep: document.getElementById('delete-confirm-step'),
    btnConfirmDelete: document.getElementById('btn-confirm-delete'),
    btnCancelDelete: document.getElementById('btn-cancel-delete'),
    btnSaveEntry: document.getElementById('btn-save-entry'),

    measureBox: document.getElementById('paginator-measure'),
    toast: document.getElementById('toast'),

    btnMusic: document.getElementById('btn-music'),
    musicLabel: document.getElementById('music-label'),
    musicPanel: document.getElementById('music-panel'),
    musicNowPlaying: document.getElementById('music-now-playing'),
    btnCloseMusic: document.getElementById('btn-close-music'),
    tabMusicAmbient: document.getElementById('tab-music-ambient'),
    tabMusicLocal: document.getElementById('tab-music-local'),
    tabLocalLabel: document.getElementById('tab-local-label'),
    tabMusicEmbed: document.getElementById('tab-music-embed'),
    musicPaneAmbient: document.getElementById('music-pane-ambient'),
    musicPaneLocal: document.getElementById('music-pane-local'),
    musicPaneEmbed: document.getElementById('music-pane-embed'),
    btnAmbientToggle: document.getElementById('btn-ambient-toggle'),
    ambientToggleLabel: document.getElementById('ambient-toggle-label'),
    btnRainToggle: document.getElementById('btn-rain-toggle'),
    ambientStatus: document.getElementById('ambient-status'),
    ambientVolume: document.getElementById('ambient-volume'),
    ambientVolumeVal: document.getElementById('ambient-volume-val'),
    musicAutoFollow: document.getElementById('music-auto-follow'),
    ambientSuiteList: document.getElementById('ambient-suite-list'),
    localMp3Input: document.getElementById('local-mp3-input'),
    btnScanMusicFolder: document.getElementById('btn-scan-music-folder'),
    btnLocalPrev: document.getElementById('btn-local-prev'),
    btnLocalPlay: document.getElementById('btn-local-play'),
    localPlayLabel: document.getElementById('local-play-label'),
    btnLocalNext: document.getElementById('btn-local-next'),
    btnLocalShuffle: document.getElementById('btn-local-shuffle'),
    btnLocalRepeat: document.getElementById('btn-local-repeat'),
    localPlayerBar: document.getElementById('local-player-bar'),
    localTrackTitle: document.getElementById('local-track-title'),
    localTrackTime: document.getElementById('local-track-time'),
    localSeekBar: document.getElementById('local-seek-bar'),
    localMp3Status: document.getElementById('local-mp3-status'),
    localMp3Volume: document.getElementById('local-mp3-volume'),
    localMp3VolumeVal: document.getElementById('local-mp3-volume-val'),
    localAutoFollow: document.getElementById('local-auto-follow'),
    localListHeading: document.getElementById('local-list-heading'),
    localSearchInput: document.getElementById('local-search-input'),
    localFilterChips: document.getElementById('local-filter-chips'),
    localSlotFilter: document.getElementById('local-slot-filter'),
    btnResetMp3Map: document.getElementById('btn-reset-mp3-map'),
    localTrackList: document.getElementById('local-track-list'),
    embedForm: document.getElementById('embed-form'),
    embedUrlInput: document.getElementById('embed-url-input'),
    btnLoadEmbed: document.getElementById('btn-load-embed'),
    btnClearEmbed: document.getElementById('btn-clear-embed'),
    musicEmbedBox: document.getElementById('music-embed-box'),
    musicEmbedFrame: document.getElementById('music-embed-frame'),
    embedPresetList: document.getElementById('embed-preset-list'),

    deskAtmosphereCanvas: document.getElementById('desk-atmosphere'),
    deskMoodBackdrop: document.getElementById('desk-mood-backdrop'),
    btnAtmosphere: document.getElementById('btn-atmosphere'),
    atmosphereLabel: document.getElementById('atmosphere-label'),
    btnReplyInbox: document.getElementById('btn-reply-inbox'),
    replyInboxBadge: document.getElementById('reply-inbox-badge'),
    btnPrivacy: document.getElementById('btn-privacy'),
    btnPrintBook: document.getElementById('btn-print-book'),
    btnExitGift: document.getElementById('btn-exit-gift'),
    coverPadlock: document.getElementById('cover-padlock'),
    photoLightbox: document.getElementById('photo-lightbox'),
    btnCloseLightbox: document.getElementById('btn-close-lightbox'),
    lightboxFrame: document.getElementById('lightbox-frame'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxActions: document.getElementById('lightbox-actions'),
    btnLightboxJump: document.getElementById('btn-lightbox-jump'),
    pinUnlockOverlay: document.getElementById('pin-unlock-overlay'),
    pinUnlockForm: document.getElementById('pin-unlock-form'),
    pinUnlockInput: document.getElementById('pin-unlock-input'),
    pinUnlockError: document.getElementById('pin-unlock-error'),
    btnCancelPin: document.getElementById('btn-cancel-pin'),
    giftWelcomeOverlay: document.getElementById('gift-welcome-overlay'),
    giftWelcomeHeading: document.getElementById('gift-welcome-heading'),
    giftWelcomeBody: document.getElementById('gift-welcome-body'),
    giftWelcomeSender: document.getElementById('gift-welcome-sender'),
    btnOpenGift: document.getElementById('btn-open-gift'),
    privacyModal: document.getElementById('privacy-modal'),
    btnClosePrivacy: document.getElementById('btn-close-privacy'),
    pinStatusText: document.getElementById('pin-status-text'),
    pinSetupInput: document.getElementById('pin-setup-input'),
    btnSavePin: document.getElementById('btn-save-pin'),
    btnRemovePin: document.getElementById('btn-remove-pin'),
    giftHeadingInput: document.getElementById('gift-heading-input'),
    giftGreetingInput: document.getElementById('gift-greeting-input'),
    giftWaInput: document.getElementById('gift-wa-input'),
    btnSaveGiftConfig: document.getElementById('btn-save-gift-config'),
    btnCopyGiftLink: document.getElementById('btn-copy-gift-link'),
    btnToggleGiftMode: document.getElementById('btn-toggle-gift-mode'),
    replyNotificationOverlay: document.getElementById('reply-notification-overlay'),
    btnCloseReplyModal: document.getElementById('btn-close-reply-modal'),
    replyModalKicker: document.getElementById('reply-modal-kicker'),
    replyModalSender: document.getElementById('reply-modal-sender'),
    replyModalDate: document.getElementById('reply-modal-date'),
    replyModalBody: document.getElementById('reply-modal-body'),
    replyModalPager: document.getElementById('reply-modal-pager'),
    btnReplyPrev: document.getElementById('btn-reply-prev'),
    replyModalCounter: document.getElementById('reply-modal-counter'),
    btnReplyNext: document.getElementById('btn-reply-next'),
    btnExportIncomingReply: document.getElementById('btn-export-incoming-reply'),
    btnAckReply: document.getElementById('btn-ack-reply'),
    btnDeleteIncomingReply: document.getElementById('btn-delete-incoming-reply'),
    replyComposeModal: document.getElementById('reply-compose-modal'),
    replyComposeForm: document.getElementById('reply-compose-form'),
    btnCloseReplyCompose: document.getElementById('btn-close-reply-compose'),
    replyModalSenderInput: document.getElementById('reply-modal-sender-input'),
    replyModalMsgInput: document.getElementById('reply-modal-msg-input'),
    btnModalReplyWa: document.getElementById('btn-modal-reply-wa'),
    btnModalReplyPng: document.getElementById('btn-modal-reply-png'),
    btnModalReplyCopy: document.getElementById('btn-modal-reply-copy'),
    privacyBackupSection: document.getElementById('privacy-backup-section'),
    btnBackupJson: document.getElementById('btn-backup-json'),
    importJsonInput: document.getElementById('import-json-input'),
    sleepTimerSelect: document.getElementById('sleep-timer-select'),
    sleepTimerStatus: document.getElementById('sleep-timer-status'),
    miniMusicPill: document.getElementById('mini-music-pill'),
    btnMiniPlay: document.getElementById('btn-mini-play'),
    btnMiniExpand: document.getElementById('btn-mini-expand'),
    miniTrackTitle: document.getElementById('mini-track-title'),
    miniSleepBadge: document.getElementById('mini-sleep-badge'),
    btnMiniNext: document.getElementById('btn-mini-next'),
    printBookRoot: document.getElementById('print-book-root'),
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function isDesktopSpread() {
    return window.innerWidth > 920;
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function countWords(text) {
    const trimmed = String(text || '')
      .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
      .trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function formatNumberId(num) {
    return new Intl.NumberFormat('id-ID').format(num);
  }

  function formatIndonesianDate(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '';
    const [year, monthStr, dayStr] = isoDate.split('-');
    const monthIndex = parseInt(monthStr, 10) - 1;
    const day = parseInt(dayStr, 10);
    return `${day} ${MONTHS_ID[monthIndex] || monthStr} ${year}`;
  }

  function todayIsoLocal() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function slugifyId(title) {
    const base = String(title || 'catatan')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 32);
    return `${base || 'catatan'}-${Date.now().toString(36)}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove('is-hidden');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.toast.classList.add('is-hidden');
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Web Audio Paper-Turn Synthesizer
     ------------------------------------------------------------------------ */

  function playPaperTurnSound() {
    if (!state.soundEnabled) return;
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!state.audioCtx) {
        state.audioCtx = new AudioCtor();
      }
      const ctx = state.audioCtx;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const duration = 0.14;
      if (!state.paperNoiseBuffer || state.paperNoiseBuffer.sampleRate !== ctx.sampleRate) {
        const sampleRate = ctx.sampleRate;
        const frameCount = Math.floor(sampleRate * duration);
        const buf = ctx.createBuffer(1, frameCount, sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < frameCount; i++) {
          const t = i / frameCount;
          const env = Math.sin(Math.PI * t) * (1 - t * 0.35);
          data[i] = (Math.random() * 2 - 1) * env;
        }
        state.paperNoiseBuffer = buf;
      }

      const source = ctx.createBufferSource();
      source.buffer = state.paperNoiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(920, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1480, ctx.currentTime + duration);
      filter.Q.value = 1.25;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.032, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();
    } catch {
      // Ignore if audio context is unavailable or blocked
    }
  }

  /* ------------------------------------------------------------------------
     Offline Felt-Piano Ambient Synthesizer & Spotify/YouTube Embed Player
     ------------------------------------------------------------------------ */

  function ensureAudioContext() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!state.audioCtx) {
      state.audioCtx = new AudioCtor();
    }
    if (state.audioCtx.state === 'suspended') {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function createHallReverbImpulse(ctx, seconds = 2.6, decay = 2.7) {
    const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const raw = Math.random() * 2 - 1;
        lp = lp * 0.64 + raw * 0.36;
        const env = Math.pow(1 - i / length, decay) * 0.55;
        data[i] = lp * env;
      }
    }
    return impulse;
  }

  function createRainNoiseBuffer(ctx, seconds = 3.2) {
    const sr = ctx.sampleRate;
    const length = Math.max(1, Math.floor(sr * seconds));
    const buffer = ctx.createBuffer(2, length, sr);
    const fadeSamples = Math.min(4096, Math.floor(length * 0.1));

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.03 * white) / 1.03;
        data[i] = lastOut * 2.2;
      }
      // Crossfade loop seam cleanly to prevent clicks
      for (let j = 0; j < fadeSamples; j++) {
        const mix = j / fadeSamples;
        const tailIdx = length - fadeSamples + j;
        const blended = data[j] * mix + data[tailIdx] * (1 - mix);
        data[j] = blended;
      }
    }
    return buffer;
  }

  function ensureAmbientEngine() {
    const ctx = ensureAudioContext();
    if (!ctx) return null;
    if (state.ambientEngine) return state.ambientEngine;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 3.5;
    compressor.attack.value = 0.015;
    compressor.release.value = 0.25;
    compressor.connect(ctx.destination);

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(compressor);

    const warmFilter = ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.value = 1950;
    warmFilter.Q.value = 0.65;

    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.72;
    warmFilter.connect(dryGain);
    dryGain.connect(masterGain);

    const reverbNode = ctx.createConvolver();
    reverbNode.buffer = createHallReverbImpulse(ctx, 2.6, 2.7);
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.38;
    warmFilter.connect(reverbNode);
    reverbNode.connect(wetGain);
    wetGain.connect(masterGain);

    const suiteBus = ctx.createGain();
    suiteBus.gain.value = 1.0;
    suiteBus.connect(warmFilter);

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = 580;
    rainFilter.Q.value = 0.5;
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.0001;
    rainFilter.connect(rainGain);
    rainGain.connect(masterGain);
    rainGain.connect(reverbNode);

    state.ambientEngine = {
      ctx,
      masterGain,
      warmFilter,
      reverbNode,
      suiteBus,
      rainFilter,
      rainGain,
      rainSource: null,
      schedulerId: null,
      barIndex: 0,
      stepIndex: 0,
      nextNoteTime: 0,
      crossfadeTimer: null,
    };

    return state.ambientEngine;
  }

  function playFeltPianoNote(midi, velocity, durationSec, when, targetBus) {
    const eng = state.ambientEngine;
    if (!eng || !targetBus) return;
    const { ctx } = eng;
    const freq = midiToFreq(midi);

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, when);
    noteGain.gain.linearRampToValueAtTime(velocity, when + 0.022);
    noteGain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, velocity * 0.42),
      when + Math.min(0.36, durationSec * 0.35)
    );
    noteGain.gain.exponentialRampToValueAtTime(0.0001, when + durationSec);

    const noteFilter = ctx.createBiquadFilter();
    noteFilter.type = 'lowpass';
    noteFilter.Q.value = 0.7;
    noteFilter.frequency.setValueAtTime(Math.min(4600, freq * 3.1), when);
    noteFilter.frequency.exponentialRampToValueAtTime(
      Math.max(240, freq * 1.12),
      when + durationSec * 0.85
    );

    noteGain.connect(noteFilter);
    noteFilter.connect(targetBus);

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, when);
    osc1.connect(noteGain);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, when);
    osc2.detune.setValueAtTime(3.5, when);
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.15;
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);

    let osc3 = null;
    let subGain = null;
    if (midi < 55) {
      osc3 = ctx.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 0.5, when);
      subGain = ctx.createGain();
      subGain.gain.value = 0.24;
      osc3.connect(subGain);
      subGain.connect(noteGain);
    }

    const stopAt = when + durationSec + 0.05;
    osc1.start(when);
    osc1.stop(stopAt);
    osc2.start(when);
    osc2.stop(stopAt);
    if (osc3) {
      osc3.start(when);
      osc3.stop(stopAt);
    }

    osc1.onended = () => {
      try {
        osc1.disconnect();
        osc2.disconnect();
        overtoneGain.disconnect();
        if (osc3) osc3.disconnect();
        if (subGain) subGain.disconnect();
        noteGain.disconnect();
        noteFilter.disconnect();
      } catch {
        // Ignore already disconnected nodes
      }
    };
  }

  function playWarmPadChord(midis, durationSec, when, targetBus) {
    const eng = state.ambientEngine;
    if (!eng || !targetBus || !midis || !midis.length) return;
    const { ctx } = eng;

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(580, when);
    padFilter.Q.value = 0.5;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, when);
    padGain.gain.linearRampToValueAtTime(0.022, when + durationSec * 0.34);
    padGain.gain.setValueAtTime(0.022, when + durationSec * 0.65);
    padGain.gain.exponentialRampToValueAtTime(0.0001, when + durationSec);

    padGain.connect(padFilter);
    padFilter.connect(targetBus);

    const oscs = [];
    for (const midi of midis) {
      const f = midiToFreq(midi);
      for (const detuneCents of [-4, 4]) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, when);
        osc.detune.setValueAtTime(detuneCents, when);
        osc.connect(padGain);
        osc.start(when);
        osc.stop(when + durationSec + 0.06);
        oscs.push(osc);
      }
    }

    const lastOsc = oscs[oscs.length - 1];
    if (lastOsc) {
      lastOsc.onended = () => {
        try {
          for (const o of oscs) o.disconnect();
          padGain.disconnect();
          padFilter.disconnect();
        } catch {
          // Ignore cleanup errors
        }
      };
    }
  }

  function startRainLayer() {
    const eng = ensureAmbientEngine();
    if (!eng) return;
    const { ctx, rainFilter, rainGain } = eng;

    if (!eng.rainSource) {
      const src = ctx.createBufferSource();
      src.buffer = createRainNoiseBuffer(ctx, 3.2);
      src.loop = true;
      src.connect(rainFilter);
      src.start();
      eng.rainSource = src;
    }

    const now = ctx.currentTime;
    rainGain.gain.cancelScheduledValues(now);
    rainGain.gain.setValueAtTime(Math.max(0.0001, rainGain.gain.value), now);
    rainGain.gain.linearRampToValueAtTime(0.055, now + 0.8);
  }

  function stopRainLayer() {
    const eng = state.ambientEngine;
    if (!eng) return;
    const { ctx, rainGain } = eng;
    const now = ctx.currentTime;
    rainGain.gain.cancelScheduledValues(now);
    rainGain.gain.setValueAtTime(Math.max(0.0001, rainGain.gain.value), now);
    rainGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
  }

  function getActiveAmbientSuite() {
    return (
      AMBIENT_SUITES.find((s) => s.id === state.ambientSuiteId) || AMBIENT_SUITES[0]
    );
  }

  function scheduleAmbientStep() {
    const eng = state.ambientEngine;
    if (!eng || !state.ambientPlaying) return;
    const { ctx } = eng;
    const suite = getActiveAmbientSuite();
    const stepSec = 60 / suite.bpm / 2;

    while (eng.nextNoteTime < ctx.currentTime + 0.28) {
      const bar = suite.bars[eng.barIndex % suite.bars.length];
      const step = eng.stepIndex;
      const microOffset = (Math.random() - 0.5) * 0.008;
      const noteTime = Math.max(ctx.currentTime + 0.015, eng.nextNoteTime + microOffset);

      if (step === 0) {
        playWarmPadChord(bar.pad, stepSec * 8.4, noteTime, eng.suiteBus);
      }

      const arpMidi = bar.arp[step];
      if (typeof arpMidi === 'number') {
        const arpVel = 0.062 + (Math.random() - 0.5) * 0.014;
        const arpDur = step === 0 ? stepSec * 4.4 : stepSec * 2.8;
        playFeltPianoNote(arpMidi, arpVel, arpDur, noteTime, eng.suiteBus);
      }

      const melMidi = bar.melody[step];
      if (typeof melMidi === 'number') {
        const melVel = 0.115 + (Math.random() - 0.5) * 0.02;
        playFeltPianoNote(melMidi, melVel, stepSec * 4.6, noteTime, eng.suiteBus);
      }

      eng.nextNoteTime += stepSec;
      eng.stepIndex += 1;
      if (eng.stepIndex >= bar.arp.length) {
        eng.stepIndex = 0;
        eng.barIndex = (eng.barIndex + 1) % suite.bars.length;
      }
    }
  }

  function startAmbientMusic() {
    if (state.localPlaying) {
      pauseLocalMp3({ userInitiated: true });
    }
    const eng = ensureAmbientEngine();
    if (!eng) {
      showToast('Browser tidak mendukung pemutar Web Audio.');
      return;
    }

    const { ctx, masterGain } = eng;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    clearInterval(eng.schedulerId);
    eng.barIndex = 0;
    eng.stepIndex = 0;
    eng.nextNoteTime = ctx.currentTime + 0.06;

    const now = ctx.currentTime;
    const targetMaster = Math.max(0.0001, state.ambientVolume * 0.52);
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(targetMaster, now + 0.6);

    state.ambientPlaying = true;
    if (state.rainEnabled) {
      startRainLayer();
    }

    scheduleAmbientStep();
    eng.schedulerId = setInterval(scheduleAmbientStep, 120);
    renderMusicPanelUI();
  }

  function stopAmbientMusic() {
    const eng = state.ambientEngine;
    state.ambientPlaying = false;
    if (eng) {
      clearInterval(eng.schedulerId);
      eng.schedulerId = null;
      const now = eng.ctx.currentTime;
      eng.masterGain.gain.cancelScheduledValues(now);
      eng.masterGain.gain.setValueAtTime(Math.max(0.0001, eng.masterGain.gain.value), now);
      eng.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.3);
      stopRainLayer();
    }
    renderMusicPanelUI();
  }

  function toggleAmbientMusic() {
    if (state.ambientPlaying) {
      stopAmbientMusic();
    } else {
      startAmbientMusic();
    }
  }

  function toggleRainLayer() {
    state.rainEnabled = !state.rainEnabled;
    if (state.ambientPlaying) {
      if (state.rainEnabled) startRainLayer();
      else stopRainLayer();
    }
    savePreferences();
    renderMusicPanelUI();
  }

  function switchAmbientSuite(suiteId, fromAuto = false) {
    const targetSuite = AMBIENT_SUITES.find((s) => s.id === suiteId);
    if (!targetSuite) return;
    if (state.ambientSuiteId === suiteId && fromAuto) {
      renderMusicPanelUI();
      return;
    }

    if (!fromAuto) {
      state.ambientAutoFollow = false;
      savePreferences();
    }

    state.ambientSuiteId = suiteId;

    const eng = state.ambientEngine;
    if (eng && state.ambientPlaying) {
      const { ctx, warmFilter } = eng;
      const now = ctx.currentTime;
      const oldBus = eng.suiteBus;
      const nextBus = ctx.createGain();
      nextBus.gain.setValueAtTime(0.0001, now);
      nextBus.connect(warmFilter);
      nextBus.gain.linearRampToValueAtTime(1.0, now + 0.55);

      oldBus.gain.cancelScheduledValues(now);
      oldBus.gain.setValueAtTime(Math.max(0.0001, oldBus.gain.value), now);
      oldBus.gain.linearRampToValueAtTime(0.0001, now + 0.5);

      clearTimeout(eng.crossfadeTimer);
      eng.crossfadeTimer = setTimeout(() => {
        try {
          oldBus.disconnect();
        } catch {
          // Ignore old bus cleanup errors
        }
      }, 650);

      eng.suiteBus = nextBus;
      eng.barIndex = 0;
      eng.stepIndex = 0;
      eng.nextNoteTime = now + 0.08;
      scheduleAmbientStep();
    }

    renderMusicPanelUI();
  }

  function resolveSuiteForActiveChapter() {
    const entryId = getActiveEntryId();
    if (!entryId) {
      const leftPg = state.pages[state.currentPageIndex];
      const rightPg = isDesktopSpread() ? state.pages[state.currentPageIndex + 1] : null;
      const isClosingKind = (pg) =>
        pg &&
        (pg.kind === 'poem' ||
          pg.kind === 'time-capsule' ||
          pg.kind === 'reader-reply' ||
          pg.kind === 'author-quotes');
      if (isClosingKind(leftPg) || isClosingKind(rightPg)) {
        return 'harapan';
      }
      return state.ambientSuiteId || 'sunyi';
    }
    if (CHAPTER_SUITE_MAP[entryId]) return CHAPTER_SUITE_MAP[entryId];

    const entry = state.book.entries.find((e) => e.id === entryId);
    const mood = entry ? entry.mood : '';
    if (mood === 'Bahagia') return 'harapan';
    if (mood === 'Bersyukur') return 'hangat';
    if (mood === 'Reflektif' || mood === 'Sedih' || mood === 'Tenang') return 'sunyi';
    if (mood === 'Rindu' || mood === 'Berharap') return 'rindu';
    return 'rindu';
  }

  function syncMusicWithActiveChapter() {
    const targetSuiteId = resolveSuiteForActiveChapter();
    if (state.ambientAutoFollow && targetSuiteId !== state.ambientSuiteId) {
      switchAmbientSuite(targetSuiteId, true);
    } else {
      renderMusicNowPlaying();
    }
    syncLocalMp3WithActiveChapter();
  }

  function renderMusicNowPlaying() {
    if (!el.musicNowPlaying) return;
    if (state.localPlaying && state.localCurrentTrackId) {
      const current = state.localTracks.find((t) => t.id === state.localCurrentTrackId);
      if (current) {
        const slot = getChapterSlotLabel(getEffectiveTrackSlot(current));
        el.musicNowPlaying.textContent = `${current.displayTitle} · ${slot}`;
        return;
      }
    }
    if (state.musicTab === 'embed' && state.embedUrl && state.embedLabel) {
      el.musicNowPlaying.textContent = state.embedLabel;
      return;
    }
    const suite = getActiveAmbientSuite();
    el.musicNowPlaying.textContent = `${suite.title} · ${suite.subtitle}`;
  }

  function parseMusicEmbedUrl(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return null;
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    let parsed;
    try {
      parsed = new URL(candidate);
    } catch {
      return null;
    }

    if (parsed.protocol !== 'https:') return null;
    const host = parsed.hostname.toLowerCase();

    if (host === 'open.spotify.com') {
      const m = parsed.pathname.match(
        /^\/(?:intl-[a-z-]+\/)?(track|playlist|album)\/([a-zA-Z0-9]{22})/
      );
      if (!m) return null;
      const kind = m[1];
      const id = m[2];
      return {
        provider: 'spotify',
        kind,
        embedSrc: `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`,
        tall: kind !== 'track',
      };
    }

    if (
      host === 'youtu.be' ||
      host === 'youtube.com' ||
      host === 'www.youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com'
    ) {
      let videoId = '';
      if (host === 'youtu.be') {
        const seg = parsed.pathname.replace(/^\/+/, '').split('/')[0];
        if (/^[a-zA-Z0-9_-]{11}$/.test(seg)) videoId = seg;
      } else if (parsed.pathname === '/watch') {
        const v = parsed.searchParams.get('v') || '';
        if (/^[a-zA-Z0-9_-]{11}$/.test(v)) videoId = v;
      } else {
        const sm = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
        if (sm) videoId = sm[1];
      }

      const listId = parsed.searchParams.get('list') || '';
      const validList = /^[a-zA-Z0-9_-]{12,}$/.test(listId) ? listId : '';

      if (videoId) {
        const q = validList ? `?list=${encodeURIComponent(validList)}&rel=0` : '?rel=0';
        return {
          provider: 'youtube',
          kind: validList ? 'playlist' : 'video',
          embedSrc: `https://www.youtube.com/embed/${videoId}${q}`,
          tall: true,
        };
      }
      if (validList) {
        return {
          provider: 'youtube',
          kind: 'playlist',
          embedSrc: `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(
            validList
          )}&rel=0`,
          tall: true,
        };
      }
    }

    return null;
  }

  function applyLoadedEmbed(rawUrl, label, { quiet = false } = {}) {
    const info = parseMusicEmbedUrl(rawUrl);
    if (!info) return false;

    if (!quiet && state.ambientPlaying) {
      stopAmbientMusic();
    }
    if (!quiet && state.localPlaying) {
      pauseLocalMp3({ userInitiated: true });
    }

    state.embedUrl = rawUrl;
    state.embedLabel =
      label ||
      (info.provider === 'spotify'
        ? `Spotify · ${info.kind === 'track' ? 'Lagu' : 'Playlist'}`
        : 'YouTube · Pemutar Musik');

    el.embedUrlInput.value = rawUrl;
    el.musicEmbedFrame.src = info.embedSrc;
    el.musicEmbedBox.classList.toggle('is-tall', Boolean(info.tall));
    el.musicEmbedBox.classList.remove('is-hidden');
    el.btnClearEmbed.classList.remove('is-hidden');

    if (!quiet) {
      savePreferences();
      showToast(`Memuat ${state.embedLabel}`);
    }
    renderMusicPanelUI();
    return true;
  }

  function clearMusicEmbed() {
    state.embedUrl = '';
    state.embedLabel = '';
    el.embedUrlInput.value = '';
    el.musicEmbedFrame.src = 'about:blank';
    el.musicEmbedBox.classList.remove('is-tall');
    el.musicEmbedBox.classList.add('is-hidden');
    el.btnClearEmbed.classList.add('is-hidden');
    savePreferences();
    renderMusicPanelUI();
  }

  function switchMusicTab(tabName) {
    if (tabName === 'embed' || tabName === 'local') {
      state.musicTab = tabName;
    } else {
      state.musicTab = 'ambient';
    }
    savePreferences();
    renderMusicPanelUI();
  }

  function openMusicPanel() {
    state.musicPanelOpen = true;
    el.musicPanel.classList.add('is-open');
    el.musicPanel.setAttribute('aria-hidden', 'false');
    el.btnMusic.setAttribute('aria-expanded', 'true');
    renderMiniMusicPill();
  }

  function closeMusicPanel() {
    state.musicPanelOpen = false;
    el.musicPanel.classList.remove('is-open');
    el.musicPanel.setAttribute('aria-hidden', 'true');
    el.btnMusic.setAttribute('aria-expanded', 'false');
    renderMiniMusicPill();
  }

  function formatSleepRemaining(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function clearSleepTimer({ resetSelect = true } = {}) {
    if (state.sleepTimerInterval) {
      clearInterval(state.sleepTimerInterval);
      state.sleepTimerInterval = null;
    }
    if (state.sleepFadeRaf) {
      cancelAnimationFrame(state.sleepFadeRaf);
      state.sleepFadeRaf = null;
    }
    state.sleepTimerMinutes = 0;
    state.sleepTimerEndsAt = 0;
    if (resetSelect && el.sleepTimerSelect) {
      el.sleepTimerSelect.value = '0';
    }
    updateSleepTimerUI();
  }

  function updateSleepTimerUI() {
    const remaining = state.sleepTimerEndsAt ? state.sleepTimerEndsAt - Date.now() : 0;
    const active = remaining > 0;
    const text = active ? formatSleepRemaining(remaining) : '';

    if (el.sleepTimerStatus) {
      el.sleepTimerStatus.textContent = active ? `Tersisa ${text}` : '';
      el.sleepTimerStatus.classList.toggle('is-hidden', !active);
    }
    if (el.miniSleepBadge) {
      el.miniSleepBadge.textContent = active ? text : '';
      el.miniSleepBadge.classList.toggle('is-hidden', !active);
    }
    renderMiniMusicPill();
  }

  function fadeOutAndPauseForSleep() {
    if (state.sleepTimerInterval) {
      clearInterval(state.sleepTimerInterval);
      state.sleepTimerInterval = null;
    }
    state.sleepTimerMinutes = 0;
    state.sleepTimerEndsAt = 0;
    if (el.sleepTimerSelect) el.sleepTimerSelect.value = '0';

    const localDeck =
      state.localPlaying && state.localDecks
        ? state.localDecks[state.localActiveDeck]
        : null;
    const localStartVol = localDeck ? localDeck.volume : 0;

    if (state.ambientPlaying && state.ambientEngine) {
      const { ctx, masterGain } = state.ambientEngine;
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 2.2);
    }

    const fadeStart = performance.now();
    const fadeDuration = 2200;

    const finishPause = () => {
      state.sleepFadeRaf = null;
      if (state.localPlaying) {
        pauseLocalMp3({ userInitiated: true });
        if (localDeck) localDeck.volume = state.localMp3Volume;
      }
      if (state.ambientPlaying) {
        stopAmbientMusic();
      }
      updateSleepTimerUI();
      showToast('Timer tidur selesai — musik dijedakan perlahan. Selamat beristirahat.');
    };

    if (!localDeck && !state.ambientPlaying) {
      updateSleepTimerUI();
      return;
    }

    const step = (now) => {
      const t = Math.max(0, Math.min(1, (now - fadeStart) / fadeDuration));
      if (localDeck && state.localPlaying) {
        localDeck.volume = Math.max(0, Math.min(1, localStartVol * (1 - t)));
      }
      if (t < 1) {
        state.sleepFadeRaf = requestAnimationFrame(step);
      } else {
        finishPause();
      }
    };
    state.sleepFadeRaf = requestAnimationFrame(step);
  }

  function setSleepTimer(minutes) {
    const mins = Math.max(0, parseInt(minutes, 10) || 0);
    clearSleepTimer({ resetSelect: false });
    if (mins <= 0) {
      showToast('Timer tidur dimatikan.');
      return;
    }
    state.sleepTimerMinutes = mins;
    state.sleepTimerEndsAt = Date.now() + mins * 60 * 1000;
    updateSleepTimerUI();
    state.sleepTimerInterval = setInterval(() => {
      if (Date.now() >= state.sleepTimerEndsAt) {
        fadeOutAndPauseForSleep();
      } else {
        updateSleepTimerUI();
      }
    }, 1000);
    showToast(`Timer tidur aktif — musik otomatis berhenti dalam ${mins} menit.`);
  }

  function renderMiniMusicPill() {
    if (!el.miniMusicPill) return;
    const isPlaying = state.localPlaying || state.ambientPlaying;
    const hasTimer = state.sleepTimerEndsAt > Date.now();
    const shouldShow = !state.musicPanelOpen && (isPlaying || hasTimer);

    el.miniMusicPill.classList.toggle('is-hidden', !shouldShow);
    if (!shouldShow) return;

    if (el.btnMiniPlay) {
      el.btnMiniPlay.classList.toggle('is-playing', isPlaying);
    }

    let titleText = 'Musik Latar';
    if (state.localPlaying && state.localCurrentTrackId) {
      const cur = state.localTracks.find((t) => t.id === state.localCurrentTrackId);
      titleText = cur ? cur.displayTitle : 'MP3 Diary';
    } else if (state.ambientPlaying) {
      const suite = getActiveAmbientSuite();
      titleText = `Piano · ${suite.title}`;
    } else if (hasTimer) {
      titleText = 'Timer Tidur Aktif';
    }
    if (el.miniTrackTitle) {
      el.miniTrackTitle.textContent = titleText;
    }
    if (el.btnMiniNext) {
      const showNext = state.localPlaying && state.localTracks.length > 1;
      el.btnMiniNext.classList.toggle('is-hidden', !showNext);
    }
  }

  function toggleMusicPanel() {
    if (state.musicPanelOpen) closeMusicPanel();
    else openMusicPanel();
  }

  function renderAmbientSuites() {
    if (!el.ambientSuiteList) return;
    el.ambientSuiteList.innerHTML = '';
    for (const suite of AMBIENT_SUITES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'suite-card';
      btn.dataset.suiteId = suite.id;
      if (suite.id === state.ambientSuiteId) btn.classList.add('is-active');

      const textWrap = document.createElement('div');
      textWrap.className = 'suite-card__text';
      const titleEl = document.createElement('span');
      titleEl.className = 'suite-card__title';
      titleEl.textContent = suite.title;
      const metaEl = document.createElement('span');
      metaEl.className = 'suite-card__meta';
      metaEl.textContent = suite.subtitle;
      textWrap.appendChild(titleEl);
      textWrap.appendChild(metaEl);

      btn.appendChild(textWrap);

      if (suite.id === state.ambientSuiteId) {
        const badge = document.createElement('span');
        badge.className = 'suite-card__badge';
        badge.textContent = state.ambientPlaying ? 'Aktif' : 'Terpilih';
        btn.appendChild(badge);
      }

      btn.addEventListener('click', () => {
        switchAmbientSuite(suite.id, false);
        if (!state.ambientPlaying) {
          startAmbientMusic();
        }
      });
      el.ambientSuiteList.appendChild(btn);
    }
  }

  function renderCuratedEmbeds() {
    if (!el.embedPresetList) return;
    el.embedPresetList.innerHTML = '';
    for (const item of CURATED_EMBED_TRACKS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'embed-preset-btn';
      btn.dataset.embedUrl = item.url;
      if (state.embedUrl === item.url) btn.classList.add('is-active');

      const top = document.createElement('div');
      top.className = 'embed-preset__top';
      const chap = document.createElement('span');
      chap.className = 'embed-preset__chapter';
      chap.textContent = item.chapter;
      top.appendChild(chap);

      const titleEl = document.createElement('span');
      titleEl.className = 'embed-preset__title';
      titleEl.textContent = item.title;

      const artistEl = document.createElement('span');
      artistEl.className = 'embed-preset__artist';
      artistEl.textContent = item.artist;

      btn.appendChild(top);
      btn.appendChild(titleEl);
      btn.appendChild(artistEl);

      btn.addEventListener('click', () => {
        applyLoadedEmbed(item.url, `${item.title} — ${item.artist}`);
      });
      el.embedPresetList.appendChild(btn);
    }
  }

  /* ------------------------------------------------------------------------
     Local MP3 Auto-Filter Classifier & Dual-Deck Crossfade Engine
     ------------------------------------------------------------------------ */

  function normalizeTrackFilename(name) {
    const withoutExt = String(name || '').replace(/\.[^/.]+$/, '');
    return withoutExt
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function classifyTrackToSlot(filename) {
    const norm = normalizeTrackFilename(filename);
    if (!norm) return { slot: 'umum', matchedKeyword: '' };
    const padded = ` ${norm} `;

    const scores = {};
    const hitWord = {};
    let hasOktoberSubTitle = false;

    const addScore = (slot, pts, kw) => {
      scores[slot] = (scores[slot] || 0) + pts;
      if (!hitWord[slot] || kw.length > hitWord[slot].length) {
        hitWord[slot] = kw;
      }
    };

    for (const rule of LOCAL_TRACK_RULES) {
      for (const titleKw of rule.titles) {
        if (padded.includes(` ${titleKw} `)) {
          addScore(rule.slot, 40 + titleKw.length, titleKw);
          if (rule.slot === 'oktober-telepon' || rule.slot === 'oktober-jeda') {
            hasOktoberSubTitle = true;
          }
        }
      }
      for (const artistKw of rule.artists) {
        if (padded.includes(` ${artistKw} `)) {
          addScore(rule.slot, 12, artistKw);
        }
      }
    }

    const prefixChecks = [
      { slot: 'oktober-telepon', re: /\b(?:oktober\s+telepon|telepon\s+malam)\b/, kw: 'oktober telepon', pts: 100 },
      { slot: 'oktober-jeda', re: /\b(?:oktober\s+jeda|kisah\s+singkat)\b/, kw: 'oktober jeda', pts: 100 },
      { slot: 'pembuka-2026', re: /\b(?:prolog|pembuka|bab\s*1)\b/, kw: 'prolog', pts: 100 },
      { slot: 'april-2026', re: /\bbab\s*2\b/, kw: 'bab 2', pts: 100 },
      { slot: 'agustus-2026', re: /\b(?:agustus|kse|bab\s*3)\b/, kw: 'agustus', pts: 100 },
      { slot: 'untuk-kamu-2026', re: /\b(?:untuk\s+kamu|surat|bab\s*5)\b/, kw: 'surat', pts: 100 },
      { slot: 'terima-kasih-oktober-2026', re: /\b(?:terima\s+kasih\s+oktober|bab\s*6)\b/, kw: 'terima kasih oktober', pts: 100 },
      { slot: 'desember-2026', re: /\bbab\s*7\b/, kw: 'bab 7', pts: 100 },
      { slot: 'desember-kesempatan-2026', re: /\b(?:kesempatan|magrib|bab\s*8)\b/, kw: 'bab 8', pts: 100 },
      { slot: 'puisi-penutup', re: /\b(?:puisi|epilog)\b/, kw: 'puisi', pts: 100 },
      { slot: 'pembuka-2026', re: /^01\b/, kw: '01', pts: 25 },
      { slot: 'april-2026', re: /^02\b/, kw: '02', pts: 25 },
      { slot: 'agustus-2026', re: /^03\b/, kw: '03', pts: 25 },
      { slot: 'untuk-kamu-2026', re: /^05\b/, kw: '05', pts: 25 },
      { slot: 'terima-kasih-oktober-2026', re: /^06\b/, kw: '06', pts: 25 },
      { slot: 'desember-2026', re: /^07\b/, kw: '07', pts: 25 },
      { slot: 'desember-kesempatan-2026', re: /^08\b/, kw: '08', pts: 25 },
    ];

    for (const p of prefixChecks) {
      if (p.re.test(norm)) {
        addScore(p.slot, p.pts, p.kw);
      }
    }

    if (!hasOktoberSubTitle) {
      if (/\bbab\s*4\b/.test(norm)) addScore('oktober-awal', 100, 'bab 4');
      else if (/^04\b/.test(norm)) addScore('oktober-awal', 25, '04');
    }

    let bestSlot = 'umum';
    let bestScore = 0;
    for (const [slotId, sc] of Object.entries(scores)) {
      if (sc > bestScore) {
        bestScore = sc;
        bestSlot = slotId;
      }
    }

    return {
      slot: bestSlot,
      matchedKeyword: bestSlot === 'umum' ? '' : hitWord[bestSlot] || '',
    };
  }

  function cleanTrackDisplayTitle(filename) {
    const raw = String(filename || '').replace(/\.[^/.]+$/, '');
    const low = raw.toLowerCase().trim();
    if (low.includes('masa ini, nanti') && low.includes('masa indah')) {
      return 'Nuca - Masa Ini, Nanti, dan Masa Indah Lainnya';
    }
    if (low === 'perayaan mati rasa') {
      return 'Umay Shahab & Natania Karin - Perayaan Mati Rasa';
    }
    let cleaned = raw
      .replace(/_/g, ' ')
      .replace(/^\d{2}\s+/, '')
      .replace(/\s*#\w+/gi, '')
      .replace(/\s*\(mp3\.pm\)/gi, '')
      .replace(
        /\s*[\(\[]\s*(?:official\s+(?:music\s+|lyric\s+|live\s+)?video|official\s+visualizer|official\s+audio|video\s+lirik\s+official|lyric\s*(?:&|and)?\s*chord\s+video|lyrics?\s+video|lirik\s+lyrics?|lyrics?|lirik\s*lagu|lirik|audio)\s*[\)\]]/gi,
        ''
      )
      .replace(/\s*\([^)]*ost[^)]*\)/gi, '')
      .replace(/\s*ost\.?[^()]*$/gi, '')
      .replace(
        /\s*\b(?:official\s+(?:music\s+|lyric\s+|live\s+)?video|official\s+audio|official\s+visualizer|lirik\s+terjemahan|lirik\s+lagu\s+indonesia|lirik\s+lagu|lirik\s+lyrics|lyrics|lirik|in\s+dope|s\s+a\s+o\s+l\s+a|lisandro\s+polo\s+edit|instrumentalnyj|from\s+the\s+motion\s+picture\s+barbie)\b/gi,
        ''
      )
      .replace(/\bTunggu Apa Lag\b/i, 'Tunggu Apa Lagi')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/\s*[\(\[]\s*[\)\]]/g, '')
      .replace(/\s{2,}/g, ' ')
      .replace(/^[\s\-–—]+|[\s\-–—]+$/g, '')
      .trim();

    return cleaned || raw.trim();
  }

  function getChapterSlotLabel(slotId) {
    const found = LOCAL_CHAPTER_SLOTS.find((s) => s.id === slotId);
    return found ? found.label : 'Semua Bab (Cadangan)';
  }

  function getEffectiveTrackSlot(track) {
    return (track && state.localSlotOverrides[track.name]) || (track && track.autoSlot) || 'umum';
  }

  function formatAudioTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function resolveLocalSlotForPageIndex(pageIdx) {
    const leftPg = state.pages[pageIdx];
    const rightPg = isDesktopSpread() ? state.pages[pageIdx + 1] : null;
    if ((leftPg && leftPg.kind === 'poem') || (rightPg && rightPg.kind === 'poem')) {
      return 'puisi-penutup';
    }
    if (
      (leftPg && leftPg.kind === 'author-quotes') ||
      (rightPg && rightPg.kind === 'author-quotes')
    ) {
      return 'akhir-2026-kita-ke-sana';
    }

    const entryId = getSpreadEntryIdAt(pageIdx);
    if (!entryId) {
      const isClosingKind = (pg) =>
        pg && (pg.kind === 'time-capsule' || pg.kind === 'reader-reply');
      if (isClosingKind(leftPg) || isClosingKind(rightPg)) {
        return 'desember-pelabuhanku-2026';
      }
      return null;
    }

    if (entryId === 'oktober-2026') {
      const startPageOneBased = state.entryStartPages['oktober-2026'] || 1;
      const startIdx = Math.max(0, startPageOneBased - 1);
      const maxVisibleIdx = Math.min(
        state.pages.length - 1,
        pageIdx + (isDesktopSpread() ? 1 : 0)
      );

      let seenTelepon = false;
      let seenKencan = false;
      let seenKisahSingkat = false;

      for (let i = startIdx; i <= maxVisibleIdx; i++) {
        const pg = state.pages[i];
        if (!pg || pg.entryId !== 'oktober-2026' || !pg.nodes) continue;
        for (const node of pg.nodes) {
          if (
            node.tagName === 'H3' ||
            (node.classList && node.classList.contains('page-subheading'))
          ) {
            const txt = String(node.textContent || '').toUpperCase();
            if (txt.includes('TENTANG SUARANYA')) seenTelepon = true;
            if (txt.includes('KENCAN PERTAMA')) seenKencan = true;
            if (txt.includes('KISAH YANG SINGKAT')) seenKisahSingkat = true;
          }
        }
      }

      if (seenKisahSingkat) return 'oktober-jeda';
      if (seenTelepon && !seenKencan) return 'oktober-telepon';
      return 'oktober-awal';
    }

    if (LOCAL_CHAPTER_SLOTS.some((s) => s.id === entryId)) {
      return entryId;
    }

    const entry = state.book.entries.find((e) => e.id === entryId);
    const mood = entry ? entry.mood : '';
    if (mood === 'Bahagia') return 'desember-kesempatan-2026';
    if (mood === 'Bersyukur') return 'agustus-2026';
    if (mood === 'Reflektif' || mood === 'Sedih' || mood === 'Tenang') return 'pembuka-2026';
    if (mood === 'Rindu' || mood === 'Berharap') return 'desember-2026';
    return 'umum';
  }

  function resolveLocalSlotForCurrentSpread() {
    return resolveLocalSlotForPageIndex(state.currentPageIndex) || 'pembuka-2026';
  }

  const CHAPTER_LEAD_TRACKS = {
    'pembuka-2026': [
      'perayaan mati rasa',
      'runtuh',
      'untungnya hidup harus tetap berjalan',
      'diri',
      'pilu membiru',
    ],
    'maret-ulang-tahun-2026': [
      'semua aku dirayakan',
      'bertaut',
      'manusia kuat',
      'home',
      'castle on the hill',
    ],
    'april-2026': [
      'mengudara',
      'mesin waktu',
      'sorai',
      'hati hati di jalan',
      'easy on me',
    ],
    'agustus-2026': [
      'rumah',
      'yang patah tumbuh',
      'kembali pulang',
      'bahagia lagi',
      'lihat kebunku',
    ],
    'oktober-awal': [
      'penjaga hati',
      'lesung pipi',
      'dari mata',
      'pesona sederhana',
      'dari planet lain',
      'interaksi',
    ],
    'oktober-telepon': [
      'nyaman',
      'bergema sampai selamanya',
      'mengenal lebih jauh',
      'mesra mesraannya kecil kecilan dulu',
      'to the bone',
    ],
    'oktober-jeda': [
      'apa mungkin',
      'lampu kuning',
      'asing',
      'tak ada ujungnya',
      'tak dianggap',
      'bohongi hati',
    ],
    'untuk-kamu-2026': [
      'surat cinta untuk starla',
      'sedikit lebih lama',
      'peri cintaku',
      'tenang',
    ],
    'terima-kasih-oktober-2026': [
      'andmesh anugerah terindah',
      'semua aku dirayakan',
      'sang dewi',
      'kenangan manis',
    ],
    'desember-2026': [
      'kota ini tak sama tanpamu',
      'gala bunga matahari',
      'hanya rindu',
      'kisah sempurna',
      'sampai jadi debu',
    ],
    'desember-kesempatan-2026': [
      'berharap pada timur',
      'ku jatuh cinta lagi',
      'pelangi',
      'cahaya',
      'seberapa pantas',
    ],
    'desember-pelabuhanku-2026': [
      'bermuara',
      'kesempurnaan cinta',
      'pilihanku',
      'daylight',
    ],
    'desember-20-2026': [
      'amin paling serius',
      'teman hidup',
      'janji setia',
      'sampai jadi debu',
      'pelukku untuk pelikmu',
    ],
    'orang-terindah-2026': [
      'bukti',
      'cinta luar biasa',
      'anugerah terindah yang pernah kumiliki',
      'you are the reason',
    ],
    'akhir-2026-kita-ke-sana': ['kita ke sana', 'kita kesana'],
    'desember-21-senyap-2026': [
      'aku yang salah',
      'pesan terakhir',
      'bertahan terluka',
      'sisa rasa',
      'the scientist',
    ],
    'desember-22-melepaskan-2026': [
      'usai',
      'pilihan yang terbaik',
      'hati hati di jalan',
      'let her go',
      'back to december',
    ],
    'desember-23-penutup-2026': [
      'yang patah tumbuh',
      'untungnya hidup harus tetap berjalan',
      'diri',
      'gonna live forever in me',
      'everglow',
    ],
    'the-end-2026-doa': [
      'yura yunita',
      'sorai',
      'gala bunga matahari',
      'cahaya',
    ],
    'puisi-penutup': ['masa indah lainnnya', 'masa ini nanti'],
  };

  function getChapterLeadRank(slotId, track) {
    const leads = CHAPTER_LEAD_TRACKS[slotId];
    if (!leads || !leads.length) return 999;
    const norm = normalizeTrackFilename(track.name || '');
    for (let i = 0; i < leads.length; i += 1) {
      if (norm.includes(leads[i])) return i;
    }
    return 999;
  }

  function sortTracksWithinSlot(slotId, tracks) {
    return tracks.slice().sort((a, b) => {
      const rankDiff =
        getChapterLeadRank(slotId, a) - getChapterLeadRank(slotId, b);
      if (rankDiff !== 0) return rankDiff;
      const aNew = String(a.url || '').includes('/Terbaru/') ? 0 : 1;
      const bNew = String(b.url || '').includes('/Terbaru/') ? 0 : 1;
      if (aNew !== bNew) return aNew - bNew;
      return String(a.displayTitle || a.name).localeCompare(
        String(b.displayTitle || b.name),
        'id',
        { numeric: true }
      );
    });
  }

  function pickTracksForSlot(slotId) {
    let chain;
    if (slotId === 'puisi-penutup') {
      chain = ['puisi-penutup', 'the-end-2026-doa', 'desember-23-penutup-2026', 'desember-22-melepaskan-2026', 'akhir-2026-kita-ke-sana', 'umum'];
    } else if (slotId === 'the-end-2026-doa') {
      chain = ['the-end-2026-doa', 'desember-23-penutup-2026', 'desember-22-melepaskan-2026', 'umum'];
    } else if (slotId === 'desember-23-penutup-2026') {
      chain = ['desember-23-penutup-2026', 'desember-22-melepaskan-2026', 'akhir-2026-kita-ke-sana', 'umum'];
    } else if (slotId === 'desember-22-melepaskan-2026') {
      chain = ['desember-22-melepaskan-2026', 'desember-21-senyap-2026', 'april-2026', 'umum'];
    } else if (slotId === 'desember-21-senyap-2026') {
      chain = ['desember-21-senyap-2026', 'desember-22-melepaskan-2026', 'desember-2026', 'umum'];
    } else if (slotId === 'akhir-2026-kita-ke-sana') {
      chain = ['akhir-2026-kita-ke-sana', 'orang-terindah-2026', 'desember-20-2026', 'desember-pelabuhanku-2026', 'umum'];
    } else if (slotId === 'orang-terindah-2026') {
      chain = ['orang-terindah-2026', 'desember-pelabuhanku-2026', 'umum'];
    } else if (slotId === 'desember-20-2026') {
      chain = ['desember-20-2026', 'desember-pelabuhanku-2026', 'umum'];
    } else if (slotId === 'desember-pelabuhanku-2026') {
      chain = ['desember-pelabuhanku-2026', 'desember-kesempatan-2026', 'umum'];
    } else if (slotId === 'oktober-telepon') {
      chain = ['oktober-telepon', 'oktober-awal', 'oktober-jeda', 'umum'];
    } else if (slotId === 'oktober-jeda') {
      chain = ['oktober-jeda', 'oktober-awal', 'untuk-kamu-2026', 'umum'];
    } else if (slotId === 'terima-kasih-oktober-2026') {
      chain = ['terima-kasih-oktober-2026', 'untuk-kamu-2026', 'umum'];
    } else {
      chain = [slotId, 'umum'];
    }

    for (const candidateSlot of chain) {
      const matched = state.localTracks.filter(
        (t) => getEffectiveTrackSlot(t) === candidateSlot
      );
      if (matched.length > 0) {
        return sortTracksWithinSlot(candidateSlot, matched);
      }
    }
    return state.localTracks;
  }

  function ensureLocalDecks() {
    if (state.localDecks) return state.localDecks;
    const decks = [new Audio(), new Audio()];

    decks.forEach((deck, idx) => {
      deck.preload = 'auto';
      deck.volume = 0;

      deck.addEventListener('timeupdate', () => {
        if (idx !== state.localActiveDeck) return;
        updateLocalSeekBarUI(deck);
      });

      deck.addEventListener('loadedmetadata', () => {
        if (idx !== state.localActiveDeck) return;
        updateLocalSeekBarUI(deck);
      });

      deck.addEventListener('ended', () => {
        if (idx !== state.localActiveDeck || !state.localPlaying) return;
        if (state.localRepeatOne) {
          deck.currentTime = 0;
          deck.play().catch(() => {});
          return;
        }
        const queue = getActiveLocalQueue();
        if (!queue.length) {
          pauseLocalMp3();
          return;
        }
        if (queue.length === 1) {
          deck.currentTime = 0;
          deck.play().catch(() => {});
          return;
        }
        const nextTrack = pickNextTrackFromQueue(queue, 1);
        playLocalTrack(nextTrack, { crossfade: false });
      });

      deck.addEventListener('error', () => {
        if (idx !== state.localActiveDeck || !state.localPlaying) return;
        state.localPlaying = false;
        if (isLocalNodeHost() && state.localSource !== 'picker') {
          state.localServerBlocked = true;
          if (!state.localErrorToastShown) {
            state.localErrorToastShown = true;
            showToast(
              'Server lama masih aktif — tutup lalu buka ulang buka-diary.bat, atau klik Pilih File MP3.'
            );
          }
        } else if (!isLocalNodeHost() && state.localSource === 'catalog') {
          state.localServerBlocked = true;
          if (!state.localErrorToastShown) {
            state.localErrorToastShown = true;
            showToast(
              'File MP3 tidak tersedia di link ini — pakai Piano Ambient, Spotify, atau Pilih File MP3.'
            );
          }
        } else {
          showToast('File audio gagal diputar. Pastikan format MP3/M4A/AAC valid.');
        }
        renderMusicPanelUI();
      });
    });

    state.localDecks = decks;
    return decks;
  }

  function updateLocalSeekBarUI(deck) {
    if (!el.localSeekBar || !el.localTrackTime) return;
    const activeDeck =
      deck || (state.localDecks && state.localDecks[state.localActiveDeck]);
    if (!activeDeck || !Number.isFinite(activeDeck.duration) || activeDeck.duration <= 0) {
      el.localSeekBar.value = '0';
      el.localTrackTime.textContent = '0:00 / 0:00';
      return;
    }
    const pct = Math.min(100, Math.max(0, (activeDeck.currentTime / activeDeck.duration) * 100));
    el.localSeekBar.value = String(Math.round(pct));
    el.localTrackTime.textContent = `${formatAudioTime(activeDeck.currentTime)} / ${formatAudioTime(
      activeDeck.duration
    )}`;
  }

  function cancelLocalCrossfade() {
    if (state.localCrossfadeRaf) {
      cancelAnimationFrame(state.localCrossfadeRaf);
      state.localCrossfadeRaf = null;
    }
  }

  function playLocalTrack(track, { crossfade = true, fadeInMs = 460 } = {}) {
    if (!track || !track.url) return;
    if (state.ambientPlaying) {
      stopAmbientMusic();
    }

    state.localUserPaused = false;
    state.localServerBlocked = false;
    const decks = ensureLocalDecks();
    const oldIdx = state.localActiveDeck;
    const oldDeck = decks[oldIdx];

    if (track.id === state.localCurrentTrackId && oldDeck.src) {
      if (!oldDeck.paused) {
        state.localPlaying = true;
        renderMusicPanelUI();
        return;
      }
      oldDeck.volume = state.localMp3Volume;
      state.localPlaying = true;
      oldDeck.play().catch(() => {
        state.localPlaying = false;
        showToast('Klik Putar MP3 untuk mengizinkan audio di browser.');
        renderMusicPanelUI();
      });
      renderMusicPanelUI();
      return;
    }

    cancelLocalCrossfade();
    const newIdx = 1 - oldIdx;
    const newDeck = decks[newIdx];
    const shouldFade = crossfade && !oldDeck.paused && oldDeck.currentTime > 0;
    const shouldSwellIn = !shouldFade && fadeInMs > 0;
    const oldStartVol = oldDeck.volume;

    state.localActiveDeck = newIdx;
    state.localCurrentTrackId = track.id;
    state.localPlaying = true;

    newDeck.src = track.url;
    newDeck.currentTime = 0;
    newDeck.volume = shouldFade || shouldSwellIn ? 0 : state.localMp3Volume;

    const playPromise = newDeck.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (state.localActiveDeck === newIdx) {
          state.localPlaying = false;
          showToast('Klik halaman atau tombol Putar MP3 untuk memutar lagu.');
          renderMusicPanelUI();
        }
      });
    }

    if (shouldFade || shouldSwellIn) {
      const startTime = performance.now();
      const durationMs = shouldFade ? 1100 : fadeInMs;
      const step = (now) => {
        const t = Math.max(0, Math.min(1, (now - startTime) / durationMs));
        newDeck.volume = Math.max(0, Math.min(1, state.localMp3Volume * t));
        if (shouldFade) {
          oldDeck.volume = Math.max(0, Math.min(1, oldStartVol * (1 - t)));
        }
        if (t < 1 && state.localActiveDeck === newIdx) {
          state.localCrossfadeRaf = requestAnimationFrame(step);
        } else {
          state.localCrossfadeRaf = null;
          if (shouldFade) {
            oldDeck.pause();
            oldDeck.currentTime = 0;
            oldDeck.volume = 0;
          }
          if (state.localActiveDeck === newIdx) {
            newDeck.volume = state.localMp3Volume;
          }
        }
      };
      if (!shouldFade) {
        oldDeck.pause();
        oldDeck.currentTime = 0;
        oldDeck.volume = 0;
      }
      state.localCrossfadeRaf = requestAnimationFrame(step);
    } else {
      oldDeck.pause();
      oldDeck.currentTime = 0;
      oldDeck.volume = 0;
    }

    renderMusicPanelUI();
  }

  function pauseLocalMp3({ userInitiated = false } = {}) {
    cancelLocalCrossfade();
    state.localPlaying = false;
    if (userInitiated) {
      state.localUserPaused = true;
    }
    if (state.localDecks) {
      for (const deck of state.localDecks) {
        if (!deck.paused) deck.pause();
      }
    }
    renderMusicPanelUI();
  }

  function getFilteredLocalTracks() {
    if (!state.localTracks.length) return [];
    const activeSlot = resolveLocalSlotForCurrentSpread();
    let list;
    if (state.localSlotFilter === 'all') {
      list = [];
      for (const slot of LOCAL_CHAPTER_SLOTS) {
        const group = state.localTracks.filter((t) => getEffectiveTrackSlot(t) === slot.id);
        if (group.length) {
          list.push(...sortTracksWithinSlot(slot.id, group));
        }
      }
    } else if (state.localSlotFilter === 'current') {
      const exact = state.localTracks.filter((t) => getEffectiveTrackSlot(t) === activeSlot);
      list = exact.length > 0 ? sortTracksWithinSlot(activeSlot, exact) : pickTracksForSlot(activeSlot);
    } else {
      const matched = state.localTracks.filter(
        (t) => getEffectiveTrackSlot(t) === state.localSlotFilter
      );
      list = sortTracksWithinSlot(state.localSlotFilter, matched);
    }
    const q = String(state.localSearchQuery || '').trim().toLowerCase();
    if (q) {
      list = list.filter((t) => {
        const slotLbl = getChapterSlotLabel(getEffectiveTrackSlot(t)).toLowerCase();
        return (
          t.displayTitle.toLowerCase().includes(q) ||
          t.name.toLowerCase().includes(q) ||
          slotLbl.includes(q)
        );
      });
    }
    return list;
  }

  function getActiveLocalQueue() {
    if (!state.localTracks.length) return [];
    if (state.localSlotFilter === 'current' && !state.localSearchQuery && !state.localShuffle) {
      const chapQueue = pickTracksForSlot(resolveLocalSlotForCurrentSpread());
      return chapQueue.length ? chapQueue : state.localTracks;
    }
    const filtered = getFilteredLocalTracks();
    return filtered.length ? filtered : state.localTracks;
  }

  function pickNextTrackFromQueue(queue, step = 1) {
    if (!queue.length) return null;
    if (queue.length === 1) return queue[0];
    const curPos = queue.findIndex((t) => t.id === state.localCurrentTrackId);
    if (state.localShuffle) {
      let randIdx = Math.floor(Math.random() * queue.length);
      if (randIdx === curPos) randIdx = (curPos + 1) % queue.length;
      return queue[randIdx];
    }
    const base = curPos === -1 ? (step > 0 ? -1 : 0) : curPos;
    return queue[(base + step + queue.length) % queue.length];
  }

  function toggleLocalPlay() {
    if (!state.localTracks.length) {
      showToast('Tambahkan file MP3 dari perangkat untuk mulai memutar lagu.');
      return;
    }
    if (state.localPlaying) {
      pauseLocalMp3({ userInitiated: true });
      return;
    }
    state.localUserPaused = false;
    state.localServerBlocked = false;
    state.localErrorToastShown = false;
    const queue = getActiveLocalQueue();
    const cur = state.localTracks.find((t) => t.id === state.localCurrentTrackId);
    if (cur) {
      playLocalTrack(cur, { crossfade: false });
      return;
    }
    const chosen = state.localShuffle
      ? pickNextTrackFromQueue(queue, 1)
      : queue[0] || state.localTracks[0];
    playLocalTrack(chosen, { crossfade: false });
  }

  function playPrevLocalTrack() {
    if (!state.localTracks.length) return;
    state.localUserPaused = false;
    if (state.localDecks) {
      const deck = state.localDecks[state.localActiveDeck];
      if (deck && deck.currentTime > 3.5) {
        deck.currentTime = 0;
        if (!state.localPlaying) {
          state.localPlaying = true;
          deck.play().catch(() => {});
          renderMusicPanelUI();
        }
        return;
      }
    }
    const queue = getActiveLocalQueue();
    const list = queue.length > 1 ? queue : state.localTracks;
    const prevTrack = pickNextTrackFromQueue(list, -1);
    playLocalTrack(prevTrack, { crossfade: true });
  }

  function playNextLocalTrack() {
    if (!state.localTracks.length) return;
    state.localUserPaused = false;
    const queue = getActiveLocalQueue();
    const list = queue.length > 1 ? queue : state.localTracks;
    const nextTrack = pickNextTrackFromQueue(list, 1);
    playLocalTrack(nextTrack, { crossfade: true });
  }

  function syncLocalMp3ForPageIndex(pageIdx, { isBookOpen = state.isOpen } = {}) {
    if (!isBookOpen) {
      if (state.localPlaying) {
        pauseLocalMp3({ userInitiated: false });
      }
      return;
    }

    if (!state.localTracks.length) {
      if (state.musicPanelOpen && state.musicTab === 'local') {
        renderMusicPanelUI();
      }
      return;
    }

    if (state.ambientPlaying || (state.musicTab === 'embed' && state.embedUrl)) {
      return;
    }

    const slotId = resolveLocalSlotForPageIndex(pageIdx);
    if (!slotId) {
      if (state.localPlaying && state.localAutoFollow) {
        pauseLocalMp3({ userInitiated: false });
      } else if (state.musicPanelOpen && state.musicTab === 'local') {
        renderMusicPanelUI();
      }
      return;
    }

    if (!state.localAutoFollow || state.localUserPaused || state.localServerBlocked) {
      if (state.musicPanelOpen && state.musicTab === 'local') {
        renderMusicPanelUI();
      }
      return;
    }

    const candidates = pickTracksForSlot(slotId);
    if (!candidates.length) return;

    state.musicTab = 'local';
    const stillMatches = candidates.some((t) => t.id === state.localCurrentTrackId);
    if (state.localPlaying && stillMatches) {
      renderMusicPanelUI();
      return;
    }

    const chosen =
      !state.localPlaying && stillMatches
        ? candidates.find((t) => t.id === state.localCurrentTrackId) || candidates[0]
        : candidates[0];
    playLocalTrack(chosen, { crossfade: state.localPlaying, fadeInMs: 480 });
  }

  function syncLocalMp3WithActiveChapter() {
    syncLocalMp3ForPageIndex(state.currentPageIndex, { isBookOpen: state.isOpen });
  }

  function revokeLocalObjectUrls() {
    for (const url of state.localObjectUrls) {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // Ignore revoke errors
      }
    }
    state.localObjectUrls = [];
  }

  function applyLocalTrackList(rawTracks, sourceLabel) {
    pauseLocalMp3();
    state.localCurrentTrackId = null;
    state.localTracks = rawTracks.map((item, idx) => {
      const res = classifyTrackToSlot(item.name);
      return {
        id: `local-${idx}-${item.name}`,
        name: item.name,
        displayTitle: cleanTrackDisplayTitle(item.name),
        url: item.url,
        autoSlot: res.slot,
        matchedKeyword: res.matchedKeyword,
      };
    });
    state.localSource = sourceLabel;
    updateLocalSeekBarUI(null);
    renderMusicPanelUI();
  }

  function isLocalNodeHost() {
    if (window.location.protocol === 'file:') return false;
    const h = String(window.location.hostname || '').toLowerCase();
    return h === '127.0.0.1' || h === 'localhost' || h === '::1';
  }

  function loadCatalogFallbackTracks() {
    if (
      state.localTracks.length > 0 ||
      !Array.isArray(window.DIARY_MUSIC_CATALOG) ||
      window.DIARY_MUSIC_CATALOG.length === 0
    ) {
      return false;
    }
    const mapped = window.DIARY_MUSIC_CATALOG.map((item) => ({
      name: item.name,
      url: String(item.url || '').replace(/^\/+/, ''),
    }));
    applyLocalTrackList(mapped, 'catalog');
    if (!state.hasSavedMusicTabPref) {
      state.musicTab = 'local';
      renderMusicPanelUI();
    }
    return true;
  }

  function loadLocalTracksFromFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) =>
      /\.(mp3|m4a|ogg|wav|flac|aac)$/i.test(f.name) || (f.type && f.type.startsWith('audio/'))
    );
    if (!files.length) {
      showToast('Tidak ada file audio (.mp3/.m4a/.ogg/.wav) yang dipilih.');
      return;
    }
    files.sort((a, b) => a.name.localeCompare(b.name, 'id', { numeric: true }));
    const existingNames = new Set(state.localTracks.map((t) => t.name));
    let addedCount = 0;
    for (const file of files) {
      if (existingNames.has(file.name)) continue;
      const objUrl = URL.createObjectURL(file);
      state.localObjectUrls.push(objUrl);
      const res = classifyTrackToSlot(file.name);
      state.localTracks.push({
        id: `local-user-${Date.now().toString(36)}-${addedCount}-${file.name}`,
        name: file.name,
        displayTitle: cleanTrackDisplayTitle(file.name),
        url: objUrl,
        autoSlot: res.slot,
        matchedKeyword: res.matchedKeyword,
      });
      existingNames.add(file.name);
      addedCount += 1;
    }
    state.localSlotFilter = 'all';
    switchMusicTab('local');
    renderMusicPanelUI();
    showToast(
      addedCount > 0
        ? `+${addedCount} lagu ditambahkan (total ${state.localTracks.length} lagu siap diputar).`
        : 'Lagu tersebut sudah ada di daftar.'
    );
  }

  async function scanServerMusicFolder({ quiet = false } = {}) {
    if (!isLocalNodeHost()) {
      loadCatalogFallbackTracks();
      if (!quiet) {
        if (state.localTracks.length > 0) {
          showToast(`${state.localTracks.length} lagu dari katalog music/ siap diputar.`);
        } else {
          showToast('Gunakan tombol Pilih File MP3 di panel musik untuk memutar lagu dari perangkat.');
        }
      }
      renderMusicPanelUI();
      return;
    }

    try {
      const res = await fetch('/api/music', { cache: 'no-store' });
      if (!res.ok) throw new Error('Music API unavailable');
      const data = await res.json();
      const files = Array.isArray(data.files) ? data.files : [];
      if (!files.length) {
        loadCatalogFallbackTracks();
        if (!quiet) {
          showToast('Folder music/ masih kosong. Taruh file MP3 atau klik Pilih File MP3.');
        }
        renderMusicPanelUI();
        return;
      }
      revokeLocalObjectUrls();
      state.localServerBlocked = false;
      state.localErrorToastShown = false;
      const sameNames =
        state.localTracks.length === files.length &&
        files.every((f, idx) => state.localTracks[idx]?.name === f.name);
      if (sameNames && state.localSource === 'catalog') {
        state.localSource = 'server';
        files.forEach((f, idx) => {
          state.localTracks[idx].url = f.url;
        });
      } else {
        applyLocalTrackList(files, 'server');
        if (state.isOpen) {
          syncLocalMp3ForPageIndex(state.currentPageIndex, { isBookOpen: true });
        }
      }
      if (!state.hasSavedMusicTabPref && !state.ambientPlaying) {
        state.musicTab = 'local';
        renderMusicPanelUI();
      }
      if (!quiet) {
        const matchedCount = state.localTracks.filter((t) => t.autoSlot !== 'umum').length;
        showToast(
          `Ditemukan ${state.localTracks.length} lagu di folder music/ (${matchedCount} cocok ke bab).`
        );
      }
    } catch {
      loadCatalogFallbackTracks();
      if (!quiet) {
        showToast('Folder music/ belum terbaca server. Restart buka-diary.bat atau klik Pilih File MP3.');
      }
      renderMusicPanelUI();
    }
  }

  const SHORT_SLOT_LABELS = {
    'pembuka-2026': 'Prolog',
    'maret-ulang-tahun-2026': '29 Maret',
    'april-2026': 'April',
    'agustus-2026': 'Agustus',
    'oktober-awal': 'Okt Awal',
    'oktober-telepon': 'Telepon',
    'oktober-jeda': 'Okt Jeda',
    'untuk-kamu-2026': 'Untuk Kamu',
    'terima-kasih-oktober-2026': 'Terima Kasih',
    'desember-2026': 'Desember',
    'desember-kesempatan-2026': '1 Des',
    'desember-pelabuhanku-2026': '6 Des',
    'desember-20-2026': '20 Des',
    'orang-terindah-2026': 'Orang Terindah',
    'akhir-2026-kita-ke-sana': 'Kita Ke Sana',
    'desember-21-senyap-2026': '21 Des',
    'desember-22-melepaskan-2026': '22 Des',
    'desember-23-penutup-2026': '23 Des',
    'the-end-2026-doa': 'The End 2026',
    'puisi-penutup': 'Puisi Penutup',
    umum: 'Umum',
  };

  function getShortSlotLabel(slotId) {
    return SHORT_SLOT_LABELS[slotId] || getChapterSlotLabel(slotId);
  }

  function renderLocalTrackList() {
    if (!el.localTrackList || !el.localSlotFilter) return;
    el.localTrackList.innerHTML = '';

    const hasOverrides = Object.keys(state.localSlotOverrides).length > 0;
    el.btnResetMp3Map.classList.toggle('is-hidden', !hasOverrides || !state.localTracks.length);

    if (!state.localTracks.length) {
      el.localSlotFilter.innerHTML = '';
      if (el.localFilterChips) el.localFilterChips.innerHTML = '';
      return;
    }

    const counts = {};
    for (const t of state.localTracks) {
      const s = getEffectiveTrackSlot(t);
      counts[s] = (counts[s] || 0) + 1;
    }

    const activeSlot = resolveLocalSlotForCurrentSpread();
    const activeSlotLabel = getChapterSlotLabel(activeSlot);
    const activeSlotCount = counts[activeSlot] || 0;

    el.localSlotFilter.innerHTML = '';
    const optAll = document.createElement('option');
    optAll.value = 'all';
    optAll.textContent = `Semua Lagu (${state.localTracks.length} lagu)`;
    el.localSlotFilter.appendChild(optAll);

    const optCurrent = document.createElement('option');
    optCurrent.value = 'current';
    optCurrent.textContent = `Bab Aktif: ${activeSlotLabel} (${activeSlotCount} lagu)`;
    el.localSlotFilter.appendChild(optCurrent);

    for (const slot of LOCAL_CHAPTER_SLOTS) {
      const c = counts[slot.id] || 0;
      if (c > 0) {
        const opt = document.createElement('option');
        opt.value = slot.id;
        opt.textContent = `${slot.label} (${c} lagu)`;
        el.localSlotFilter.appendChild(opt);
      }
    }

    const validFilter =
      state.localSlotFilter === 'all' ||
      state.localSlotFilter === 'current' ||
      Boolean(counts[state.localSlotFilter]);
    if (!validFilter) {
      state.localSlotFilter = 'all';
    }
    el.localSlotFilter.value = state.localSlotFilter;

    if (el.localFilterChips) {
      el.localFilterChips.innerHTML = '';
      const chipDefs = [
        { id: 'all', label: `Semua (${state.localTracks.length})` },
        { id: 'current', label: `Bab Aktif (${activeSlotCount})` },
      ];
      for (const slot of LOCAL_CHAPTER_SLOTS) {
        const c = counts[slot.id] || 0;
        if (c > 0) {
          chipDefs.push({ id: slot.id, label: `${getShortSlotLabel(slot.id)} (${c})` });
        }
      }
      for (const def of chipDefs) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'local-filter-chip';
        if (state.localSlotFilter === def.id) chip.classList.add('is-active');
        chip.textContent = def.label;
        chip.addEventListener('click', () => {
          state.localSlotFilter = def.id;
          renderLocalTrackList();
        });
        el.localFilterChips.appendChild(chip);
      }
    }

    const visibleTracks = getFilteredLocalTracks();
    const searchQ = String(state.localSearchQuery || '').trim();

    if (el.localListHeading) {
      el.localListHeading.textContent = searchQ
        ? `Hasil Pencarian (${visibleTracks.length} dari ${state.localTracks.length} lagu)`
        : state.localSlotFilter === 'all'
        ? `Dikelompokkan per Bab (${state.localTracks.length} Lagu)`
        : state.localSlotFilter === 'current'
        ? `Lagu ${activeSlotLabel} (${visibleTracks.length})`
        : `${getChapterSlotLabel(state.localSlotFilter)} (${visibleTracks.length})`;
    }

    if (!visibleTracks.length) {
      const emptyNote = document.createElement('p');
      emptyNote.className = 'local-empty-note';
      emptyNote.textContent = state.localSearchQuery
        ? 'Tidak ada lagu yang cocok dengan pencarianmu.'
        : 'Belum ada lagu di kategori bab ini.';
      el.localTrackList.appendChild(emptyNote);
      return;
    }

    const buildTrackRow = (track, idxInList, isGrouped) => {
      const item = document.createElement('div');
      item.className = 'local-track-item';
      const isCurrent = track.id === state.localCurrentTrackId;
      if (isCurrent) item.classList.add('is-active');
      if (isCurrent && state.localPlaying) item.classList.add('is-playing');

      const top = document.createElement('div');
      top.className = 'local-track-item__top';

      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'local-track-play-trigger';

      const numSpan = document.createElement('span');
      numSpan.className = 'local-track-num';
      numSpan.textContent =
        isCurrent && state.localPlaying ? '♪' : String(idxInList + 1).padStart(2, '0');

      const infoWrap = document.createElement('span');
      infoWrap.className = 'local-track-info';

      const titleSpan = document.createElement('span');
      titleSpan.className = 'local-track-name';
      titleSpan.textContent = track.displayTitle;

      const subSpan = document.createElement('span');
      subSpan.className = 'local-track-sub';
      const effSlot = getEffectiveTrackSlot(track);
      if (isGrouped) {
        if (state.localSlotOverrides[track.name]) {
          subSpan.textContent = idxInList === 0 ? 'Lagu Utama Bab · Manual' : 'Manual';
        } else if (idxInList === 0) {
          subSpan.textContent =
            effSlot === 'puisi-penutup' ? 'Lagu Khusus Puisi Penutup' : 'Lagu Utama Bab (#1)';
        } else {
          subSpan.textContent = String(track.url || '').includes('/Terbaru/')
            ? 'Koleksi Terbaru'
            : 'Koleksi Diary';
        }
      } else {
        subSpan.textContent = state.localSlotOverrides[track.name]
          ? `${getShortSlotLabel(effSlot)} · Manual`
          : idxInList === 0
          ? `${getShortSlotLabel(effSlot)} · Utama #1`
          : getShortSlotLabel(effSlot);
      }

      infoWrap.appendChild(titleSpan);
      infoWrap.appendChild(subSpan);
      playBtn.appendChild(numSpan);
      playBtn.appendChild(infoWrap);

      playBtn.addEventListener('click', () => {
        playLocalTrack(track, { crossfade: true });
      });
      top.appendChild(playBtn);

      if (isCurrent) {
        const badge = document.createElement('span');
        badge.className = 'local-track-badge';
        badge.textContent = state.localPlaying ? 'Putar' : 'Jeda';
        top.appendChild(badge);
      }

      const mapBtn = document.createElement('button');
      mapBtn.type = 'button';
      mapBtn.className = 'local-track-map-btn';
      const isEditing = state.localEditingTrackId === track.id;
      if (isEditing) mapBtn.classList.add('is-open');
      mapBtn.title = 'Atur bab untuk lagu ini';
      mapBtn.setAttribute('aria-label', `Atur bab untuk ${track.displayTitle}`);
      mapBtn.innerHTML =
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>';
      mapBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.localEditingTrackId = isEditing ? null : track.id;
        renderLocalTrackList();
      });
      top.appendChild(mapBtn);

      item.appendChild(top);

      if (isEditing) {
        const select = document.createElement('select');
        select.className = 'local-track-select';
        select.setAttribute('aria-label', `Bab untuk ${track.displayTitle}`);
        for (const slot of LOCAL_CHAPTER_SLOTS) {
          const opt = document.createElement('option');
          opt.value = slot.id;
          opt.textContent =
            slot.id === track.autoSlot && !state.localSlotOverrides[track.name]
              ? `Auto · ${slot.label}`
              : slot.label;
          if (slot.id === effSlot) opt.selected = true;
          select.appendChild(opt);
        }
        select.addEventListener('change', (e) => {
          const nextSlot = e.target.value;
          if (nextSlot === track.autoSlot) {
            delete state.localSlotOverrides[track.name];
          } else {
            state.localSlotOverrides[track.name] = nextSlot;
          }
          savePreferences();
          renderLocalTrackList();
          if (state.localPlaying && state.localAutoFollow) {
            syncLocalMp3WithActiveChapter();
          }
        });
        item.appendChild(select);
      }

      return item;
    };

    if (state.localSlotFilter === 'all') {
      const groupedMap = new Map();
      for (const track of visibleTracks) {
        const slotId = getEffectiveTrackSlot(track);
        if (!groupedMap.has(slotId)) groupedMap.set(slotId, []);
        groupedMap.get(slotId).push(track);
      }

      for (const slot of LOCAL_CHAPTER_SLOTS) {
        const groupTracks = groupedMap.get(slot.id);
        if (!groupTracks || !groupTracks.length) continue;

        const section = document.createElement('section');
        section.className = 'local-chapter-group';
        const isActiveChapter = slot.id === activeSlot;
        const isCollapsed = !searchQ && Boolean(state.localCollapsedGroups[slot.id]);
        if (isActiveChapter) section.classList.add('is-active-chapter');
        if (isCollapsed) section.classList.add('is-collapsed');

        const head = document.createElement('div');
        head.className = 'local-chapter-group__head';

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'local-chapter-group__toggle';
        toggleBtn.setAttribute('aria-expanded', String(!isCollapsed));

        const chev = document.createElement('span');
        chev.className = 'local-chapter-group__chev';
        chev.textContent = isCollapsed ? '▸' : '▾';

        const titleEl = document.createElement('span');
        titleEl.className = 'local-chapter-group__title';
        titleEl.textContent = slot.label;

        const countEl = document.createElement('span');
        countEl.className = 'local-chapter-group__count';
        countEl.textContent = `${groupTracks.length}`;

        toggleBtn.appendChild(chev);
        toggleBtn.appendChild(titleEl);
        if (isActiveChapter) {
          const activeTag = document.createElement('span');
          activeTag.className = 'local-chapter-group__active-tag';
          activeTag.textContent = 'Bab Ini';
          toggleBtn.appendChild(activeTag);
        }
        toggleBtn.appendChild(countEl);

        toggleBtn.addEventListener('click', () => {
          state.localCollapsedGroups[slot.id] = !state.localCollapsedGroups[slot.id];
          renderLocalTrackList();
        });

        const playGroupBtn = document.createElement('button');
        playGroupBtn.type = 'button';
        playGroupBtn.className = 'local-chapter-group__play';
        playGroupBtn.title = `Putar lagu utama ${slot.label}`;
        playGroupBtn.textContent = '▶';
        playGroupBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          playLocalTrack(groupTracks[0], { crossfade: true });
        });

        head.appendChild(toggleBtn);
        head.appendChild(playGroupBtn);
        section.appendChild(head);

        const bodyList = document.createElement('div');
        bodyList.className = 'local-chapter-group__list';
        groupTracks.forEach((track, gIdx) => {
          bodyList.appendChild(buildTrackRow(track, gIdx, true));
        });
        section.appendChild(bodyList);

        el.localTrackList.appendChild(section);
      }
      return;
    }

    visibleTracks.forEach((track, idx) => {
      el.localTrackList.appendChild(buildTrackRow(track, idx, false));
    });
  }

  function renderMusicPanelUI() {
    const isEmbedTab = state.musicTab === 'embed';
    const isLocalTab = state.musicTab === 'local';
    const isAmbientTab = !isEmbedTab && !isLocalTab;

    el.tabMusicAmbient.classList.toggle('is-active', isAmbientTab);
    el.tabMusicAmbient.setAttribute('aria-selected', isAmbientTab ? 'true' : 'false');
    el.tabMusicLocal.classList.toggle('is-active', isLocalTab);
    el.tabMusicLocal.setAttribute('aria-selected', isLocalTab ? 'true' : 'false');
    el.tabMusicEmbed.classList.toggle('is-active', isEmbedTab);
    el.tabMusicEmbed.setAttribute('aria-selected', isEmbedTab ? 'true' : 'false');

    el.musicPaneAmbient.classList.toggle('is-hidden', !isAmbientTab);
    el.musicPaneLocal.classList.toggle('is-hidden', !isLocalTab);
    el.musicPaneEmbed.classList.toggle('is-hidden', !isEmbedTab);

    el.btnAmbientToggle.classList.toggle('is-playing', state.ambientPlaying);
    el.ambientToggleLabel.textContent = state.ambientPlaying
      ? 'Jeda Piano'
      : 'Putar Piano';

    el.btnRainToggle.classList.toggle('is-active', state.rainEnabled);
    el.btnRainToggle.setAttribute('aria-pressed', state.rainEnabled ? 'true' : 'false');

    const activeAudio = state.ambientPlaying || state.localPlaying || Boolean(state.embedUrl);
    el.btnMusic.classList.toggle('is-playing', activeAudio);

    const volPct = Math.round(state.ambientVolume * 100);
    el.ambientVolume.value = String(volPct);
    el.ambientVolumeVal.textContent = `${volPct}%`;
    el.musicAutoFollow.checked = state.ambientAutoFollow;

    const suite = getActiveAmbientSuite();
    if (state.ambientPlaying) {
      el.ambientStatus.textContent = state.rainEnabled
        ? `Sedang mengalun: ${suite.title} + Gerimis malam`
        : `Sedang mengalun: ${suite.title}`;
    } else {
      el.ambientStatus.textContent = 'Siap diputar · 100% offline tanpa MP3';
    }

    // Local MP3 Jukebox pane state
    const hasLocalTracks = state.localTracks.length > 0;
    if (el.tabLocalLabel) {
      el.tabLocalLabel.textContent = hasLocalTracks
        ? `Daftar Lagu (${state.localTracks.length})`
        : 'Daftar Lagu';
    }
    if (el.btnScanMusicFolder) {
      el.btnScanMusicFolder.classList.toggle('is-hidden', !isLocalNodeHost());
    }
    if (el.btnLocalPrev) el.btnLocalPrev.disabled = !hasLocalTracks;
    el.btnLocalPlay.disabled = !hasLocalTracks;
    el.btnLocalNext.disabled = !hasLocalTracks;
    el.btnLocalPlay.classList.toggle('is-playing', state.localPlaying);
    el.localPlayLabel.textContent = state.localPlaying ? 'Jeda' : 'Putar';

    if (el.btnLocalShuffle) {
      el.btnLocalShuffle.classList.toggle('is-active', state.localShuffle);
      el.btnLocalShuffle.setAttribute('aria-pressed', state.localShuffle ? 'true' : 'false');
    }
    if (el.btnLocalRepeat) {
      el.btnLocalRepeat.classList.toggle('is-active', state.localRepeatOne);
      el.btnLocalRepeat.setAttribute('aria-pressed', state.localRepeatOne ? 'true' : 'false');
    }

    const localPct = Math.round(state.localMp3Volume * 100);
    el.localMp3Volume.value = String(localPct);
    el.localMp3VolumeVal.textContent = `${localPct}%`;
    el.localAutoFollow.checked = state.localAutoFollow;

    const curLocal = state.localTracks.find((t) => t.id === state.localCurrentTrackId);
    if (curLocal) {
      el.localTrackTitle.textContent = curLocal.displayTitle;
      el.localPlayerBar.classList.remove('is-hidden');
    } else {
      el.localPlayerBar.classList.add('is-hidden');
    }

    if (!hasLocalTracks) {
      el.localMp3Status.textContent =
        'Belum ada lagu dimuat. Klik + Tambah MP3 dari Perangkat di bawah untuk memuat lagumu.';
    } else {
      const activeSlotLabel = getChapterSlotLabel(resolveLocalSlotForCurrentSpread());
      el.localMp3Status.textContent = state.localPlaying && curLocal
        ? `Diputar (${getShortSlotLabel(getEffectiveTrackSlot(curLocal))}): ${curLocal.displayTitle}`
        : `${state.localTracks.length} lagu tersedia · Bab aktif: ${activeSlotLabel}`;
    }

    renderMusicNowPlaying();
    renderAmbientSuites();
    renderLocalTrackList();
    renderCuratedEmbeds();
    renderMiniMusicPill();
  }

  /* ------------------------------------------------------------------------
     Storage & Local Server Sync (with v1/v2/v3 -> v4 Migration)
     ------------------------------------------------------------------------ */

  function loadPreferences() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const prefs = JSON.parse(raw);
        if (THEME_PRESETS.some((t) => t.id === prefs.theme)) {
          state.theme = prefs.theme;
        }
        if (FONT_SIZES.includes(prefs.fontSize)) {
          state.fontSize = prefs.fontSize;
        }
        if (typeof prefs.soundEnabled === 'boolean') {
          state.soundEnabled = prefs.soundEnabled;
        }
        if (typeof prefs.ambientVolume === 'number' && prefs.ambientVolume >= 0 && prefs.ambientVolume <= 1) {
          state.ambientVolume = prefs.ambientVolume;
        }
        if (typeof prefs.ambientAutoFollow === 'boolean') {
          state.ambientAutoFollow = prefs.ambientAutoFollow;
        }
        if (typeof prefs.rainEnabled === 'boolean') {
          state.rainEnabled = prefs.rainEnabled;
        }
        if (prefs.musicTab === 'ambient' || prefs.musicTab === 'embed' || prefs.musicTab === 'local') {
          state.musicTab = prefs.musicTab;
          state.hasSavedMusicTabPref = true;
        }
        if (typeof prefs.localMp3Volume === 'number' && prefs.localMp3Volume >= 0 && prefs.localMp3Volume <= 1) {
          state.localMp3Volume = prefs.localMp3Volume;
        }
        if (typeof prefs.localAutoFollow === 'boolean') {
          state.localAutoFollow = prefs.localAutoFollow;
        }
        if (typeof prefs.localShuffle === 'boolean') {
          state.localShuffle = prefs.localShuffle;
        }
        if (typeof prefs.localRepeatOne === 'boolean') {
          state.localRepeatOne = prefs.localRepeatOne;
        }
        if (prefs.localSlotOverrides && typeof prefs.localSlotOverrides === 'object') {
          state.localSlotOverrides = prefs.localSlotOverrides;
        }
        if (typeof prefs.embedUrl === 'string' && prefs.embedUrl) {
          state.embedUrl = prefs.embedUrl;
          state.embedLabel = typeof prefs.embedLabel === 'string' ? prefs.embedLabel : '';
        }
        if (typeof prefs.atmosphereEnabled === 'boolean') {
          state.atmosphereEnabled = prefs.atmosphereEnabled;
        }
        if (typeof prefs.pinHash === 'string') {
          state.pinHash = prefs.pinHash;
        }
        if (typeof prefs.giftMode === 'boolean') {
          state.giftMode = prefs.giftMode;
        }
        if (typeof prefs.lastReadPageIndex === 'number' && prefs.lastReadPageIndex >= 0) {
          state.lastReadPageIndex = Math.floor(prefs.lastReadPageIndex);
        }
        if (typeof prefs.lastReadLabel === 'string') {
          state.lastReadLabel = prefs.lastReadLabel;
        }
      }
    } catch {
      // Ignore malformed prefs
    }
    try {
      const searchParams = new URLSearchParams(window.location.search || '');
      if (searchParams.get('mode') === 'hadiah') {
        state.giftMode = true;
        state.giftUrlForced = true;
      }
      const waParam = searchParams.get('wa');
      if (waParam) {
        state.giftWhatsappOverride = normalizeWhatsappNumber(waParam);
      }
    } catch {
      // Ignore URL parse error
    }
    applyPreferences();
  }

  function savePreferences() {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          theme: state.theme,
          fontSize: state.fontSize,
          soundEnabled: state.soundEnabled,
          ambientVolume: state.ambientVolume,
          ambientAutoFollow: state.ambientAutoFollow,
          rainEnabled: state.rainEnabled,
          musicTab: state.musicTab,
          localMp3Volume: state.localMp3Volume,
          localAutoFollow: state.localAutoFollow,
          localShuffle: state.localShuffle,
          localRepeatOne: state.localRepeatOne,
          localSlotOverrides: state.localSlotOverrides,
          embedUrl: state.embedUrl,
          embedLabel: state.embedLabel,
          atmosphereEnabled: state.atmosphereEnabled,
          pinHash: state.pinHash,
          giftMode: state.giftUrlForced ? false : state.giftMode,
          lastReadPageIndex: state.lastReadPageIndex,
          lastReadLabel: state.lastReadLabel,
        })
      );
    } catch {
      // Ignore storage failure
    }
  }

  function applyPreferences() {
    el.html.setAttribute('data-theme', state.theme);
    el.html.setAttribute('data-font-size', state.fontSize);
    el.html.setAttribute('data-sound', state.soundEnabled ? 'on' : 'off');
    const activeTheme =
      THEME_PRESETS.find((t) => t.id === state.theme) || THEME_PRESETS[0];
    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) {
      metaTheme.setAttribute('content', activeTheme.metaColor);
    }
    el.themeLabel.textContent = activeTheme.label;
    el.btnSound.setAttribute('aria-pressed', state.soundEnabled ? 'true' : 'false');
    el.soundLabel.textContent = state.soundEnabled ? 'Suara Kertas' : 'Senyap';
    if (el.btnAtmosphere && el.atmosphereLabel) {
      el.btnAtmosphere.setAttribute('aria-pressed', state.atmosphereEnabled ? 'true' : 'false');
      el.atmosphereLabel.textContent = state.atmosphereEnabled ? 'Atmosfer' : 'Atmosfer Mati';
    }
    if (el.deskAtmosphereCanvas) {
      el.deskAtmosphereCanvas.classList.toggle('is-hidden', !state.atmosphereEnabled);
    }
    if (el.deskMoodBackdrop) {
      el.deskMoodBackdrop.classList.toggle('is-hidden', !state.atmosphereEnabled);
    }
  }

  function ensureBookHeirloomFields(book) {
    if (!book || typeof book !== 'object') return book;
    if (!book.uploadedPhotos || typeof book.uploadedPhotos !== 'object') {
      book.uploadedPhotos = {};
    }
    if (!book.timeCapsule || typeof book.timeCapsule !== 'object') {
      book.timeCapsule = {
        title: 'Surat untuk Aku di Malam 31 Desember 2026',
        message:
          'Semoga di penghujung tahun nanti, semua langkah kuliah & KSE berjalan lancar, hati tetap tenang, dan pelabuhan indah yang kutemukan pada 6 Desember bersama Naila selalu dijaga dengan ketulusan serta kedewasaan.',
        unlockDate: '2026-12-31',
        sealedAt: '',
        isSealed: false,
      };
    }
    if (!book.giftConfig || typeof book.giftConfig !== 'object') {
      book.giftConfig = {
        heading: 'Untuk Kamu, Naila — Pelabuhan di Penghujung 2026',
        greeting:
          'Buku kecil ini kutulis diam-diam sepanjang 2026 — tentang belajar berdamai dengan diri sendiri, rumah kedua di KSE, rasa syukur karena mengenalmu di Oktober, hingga sore 6 Desember ketika kedekatan kita menemukan namanya.',
        sender: '— Riski',
        whatsappNumber: '',
      };
    } else if (typeof book.giftConfig.whatsappNumber !== 'string') {
      book.giftConfig.whatsappNumber = '';
    }
    if (!book.readerReply || typeof book.readerReply !== 'object') {
      book.readerReply = {
        senderName: '',
        message: '',
        updatedAt: '',
      };
    }
    if (!Array.isArray(book.receivedReplies)) {
      book.receivedReplies = [];
    }
    return book;
  }

  function loadLocalBook() {
    try {
      const rawV4 = localStorage.getItem(STORAGE_KEY);
      if (rawV4) {
        const parsed = JSON.parse(rawV4);
        if (parsed && Array.isArray(parsed.entries) && parsed.entries.length > 0) {
          state.book = ensureBookHeirloomFields(parsed);
          return;
        }
      }

      const upgraded = ensureBookHeirloomFields(cloneData(seedBook));
      const seenIds = new Set(upgraded.entries.map((e) => e.id));

      for (const legacyKey of LEGACY_KEYS) {
        const rawOld = localStorage.getItem(legacyKey);
        if (!rawOld) continue;
        try {
          const oldParsed = JSON.parse(rawOld);
          if (oldParsed && oldParsed.uploadedPhotos) {
            Object.assign(upgraded.uploadedPhotos, oldParsed.uploadedPhotos);
          }
          if (oldParsed && oldParsed.timeCapsule && oldParsed.timeCapsule.sealedAt) {
            upgraded.timeCapsule = oldParsed.timeCapsule;
          }
          if (oldParsed && oldParsed.giftConfig && oldParsed.giftConfig.whatsappNumber && !upgraded.giftConfig.whatsappNumber) {
            upgraded.giftConfig.whatsappNumber = oldParsed.giftConfig.whatsappNumber;
          }
          if (oldParsed && oldParsed.readerReply && oldParsed.readerReply.message && !upgraded.readerReply.message) {
            upgraded.readerReply = oldParsed.readerReply;
          }
          if (oldParsed && Array.isArray(oldParsed.receivedReplies) && oldParsed.receivedReplies.length && !upgraded.receivedReplies.length) {
            upgraded.receivedReplies = oldParsed.receivedReplies;
          }
          if (oldParsed && Array.isArray(oldParsed.entries)) {
            for (const entry of oldParsed.entries) {
              if (entry && !entry.isSeed && entry.id && !seenIds.has(entry.id)) {
                seenIds.add(entry.id);
                upgraded.entries.push(entry);
              }
            }
          }
        } catch {
          // Ignore malformed legacy storage entry
        }
      }

      state.book = upgraded;
      saveLocalBook();
      return;
    } catch {
      // Fallback to seed
    }
    state.book = ensureBookHeirloomFields(cloneData(seedBook));
  }

  function saveLocalBook() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.book));
    } catch {
      // Ignore quota errors
    }
  }

  async function syncWithServerOnBoot() {
    if (!isLocalNodeHost()) {
      updateSyncBadge(false);
      return;
    }

    try {
      const res = await fetch('/api/entries', { cache: 'no-store' });
      if (!res.ok) throw new Error('Server unavailable');
      const data = await res.json();
      if (data && Array.isArray(data.entries)) {
        state.serverAvailable = true;
        updateSyncBadge(true);
        if (data.entries.length > 0) {
          state.book = ensureBookHeirloomFields(data);
          saveLocalBook();
          renderCoverStats();
          renderRibbonTabs();
          paginateAndRender({ preserveEntry: true });
        }
      }
    } catch {
      state.serverAvailable = false;
      updateSyncBadge(false);
    }
  }

  async function persistBook() {
    saveLocalBook();
    renderCoverStats();
    renderRibbonTabs();

    if (!isLocalNodeHost()) {
      updateSyncBadge(false);
      return;
    }

    try {
      const res = await fetch('/api/entries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.book),
      });
      if (res.ok) {
        state.serverAvailable = true;
        updateSyncBadge(true);
      } else {
        updateSyncBadge(false);
      }
    } catch {
      state.serverAvailable = false;
      updateSyncBadge(false);
    }
  }

  function updateSyncBadge(onDisk) {
    if (onDisk) {
      el.syncStatus.classList.add('is-local-disk');
      el.syncLabel.textContent = 'Tersimpan di folder';
    } else {
      el.syncStatus.classList.remove('is-local-disk');
      el.syncLabel.textContent = 'Tersimpan di browser';
    }
  }

  /* ------------------------------------------------------------------------
     Safe Inline Rich Text Builder (supports *italic* & **bold**)
     ------------------------------------------------------------------------ */

  function appendFormattedInlineText(parent, text) {
    const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        const strong = document.createElement('strong');
        strong.textContent = token.slice(2, -2);
        parent.appendChild(strong);
      } else if (token.startsWith('*') && token.endsWith('*')) {
        const em = document.createElement('em');
        em.textContent = token.slice(1, -1);
        parent.appendChild(em);
      }
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  /* ------------------------------------------------------------------------
     Dynamic Book Paginator (Epigraphs, Literary Quotes, Pencil Sketches)
     ------------------------------------------------------------------------ */

  function createEntryHeaderElement(entry) {
    const header = document.createElement('div');
    header.className = 'entry-header';

    const badges = document.createElement('div');
    badges.className = 'entry-badges';

    const chap = document.createElement('span');
    chap.className = 'badge-chapter';
    chap.textContent = entry.chapterTag || 'Catatan';
    badges.appendChild(chap);

    if (entry.mood) {
      const mood = document.createElement('span');
      mood.className = 'badge-mood';
      mood.textContent = entry.mood;
      badges.appendChild(mood);
    }

    const title = document.createElement('h2');
    title.className = 'entry-title';
    title.textContent = entry.title;

    const dateLine = document.createElement('p');
    dateLine.className = 'entry-date-line';
    dateLine.textContent = entry.dateDisplay || formatIndonesianDate(entry.date);

    header.appendChild(badges);
    header.appendChild(title);
    header.appendChild(dateLine);
    return header;
  }

  function createQuoteExportButton(quoteText, citeText, kickerText = 'Kutipan · Diary 2026') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quote-export-btn';
    btn.setAttribute('data-export-card', 'quote');
    btn.setAttribute('data-card-kicker', kickerText);
    btn.setAttribute('data-card-quote', quoteText);
    btn.setAttribute('data-card-cite', citeText || '');
    btn.setAttribute('title', 'Simpan kartu kutipan sebagai PNG');
    btn.setAttribute('aria-label', 'Simpan kartu kutipan sebagai PNG');
    btn.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg><span>Kartu PNG</span>';
    return btn;
  }

  function createEpigraphElement(epigraph) {
    const box = document.createElement('aside');
    box.className = 'chapter-epigraph';

    const q = document.createElement('p');
    q.className = 'chapter-epigraph__quote';
    q.textContent = `“${epigraph.quote}”`;

    const foot = document.createElement('div');
    foot.className = 'quote-card-foot';

    const cite = document.createElement('p');
    cite.className = 'chapter-epigraph__cite';
    const citeParts = [epigraph.author];
    if (epigraph.book) citeParts.push(epigraph.book);
    const citeLabel = `— ${citeParts.join(', ')}`;
    cite.textContent = citeLabel;

    foot.appendChild(cite);
    foot.appendChild(createQuoteExportButton(epigraph.quote, citeLabel, 'Epigraf Bab · Diary 2026'));

    box.appendChild(q);
    box.appendChild(foot);
    return box;
  }

  function parseEntryBlocks(entry) {
    const blocks = [];

    if (entry.epigraph && entry.epigraph.quote) {
      blocks.push({ type: 'epigraph', epigraph: entry.epigraph });
    }

    const rawLines = String(entry.content || '')
      .replace(/\r\n/g, '\n')
      .split(/\n+/);

    let i = 0;
    while (i < rawLines.length) {
      const line = rawLines[i].trim();
      if (!line) {
        i += 1;
        continue;
      }

      const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        const rawAlt = imgMatch[1].trim();
        const rawSrc = imgMatch[2].trim();
        const polaroidMatch = rawAlt.match(/^polaroid(?::([a-z]+))?\|(.*)$/i);
        const isPersonalPhoto =
          Boolean(polaroidMatch) ||
          rawSrc.startsWith('photos/') ||
          rawSrc.startsWith('upload://') ||
          rawSrc.startsWith('data:image/');
        if (isPersonalPhoto && !rawSrc.startsWith('illustrations/')) {
          const styleKey = polaroidMatch && polaroidMatch[1] ? polaroidMatch[1].toLowerCase() : 'warm';
          const captionText = polaroidMatch ? polaroidMatch[2].trim() : rawAlt;
          blocks.push({
            type: 'polaroid',
            style: ['natural', 'sepia', 'sketch', 'warm'].includes(styleKey) ? styleKey : 'warm',
            alt: captionText || 'Potret kenangan',
            caption: captionText,
            src: rawSrc,
          });
        } else {
          blocks.push({
            type: 'sketch',
            alt: rawAlt || 'Sketsa pensil kenangan',
            src: rawSrc,
          });
        }
        i += 1;
      } else if (line === '---' || line === '***') {
        blocks.push({ type: 'hr', text: '' });
        i += 1;
      } else if (line.startsWith('### ')) {
        blocks.push({ type: 'subheading', text: line.slice(4).trim() });
        i += 1;
      } else if (line.startsWith('> ')) {
        const quoteLines = [];
        while (i < rawLines.length && rawLines[i].trim().startsWith('> ')) {
          quoteLines.push(rawLines[i].trim().slice(2).trim());
          i += 1;
        }
        const citeLineIdx = quoteLines.findIndex(
          (ql) => ql.startsWith('—') || ql.startsWith('--')
        );
        if (citeLineIdx > 0) {
          const quoteBody = quoteLines.slice(0, citeLineIdx).join(' ');
          const citeText = quoteLines.slice(citeLineIdx).join(' ');
          blocks.push({
            type: 'literary-quote',
            quote: quoteBody,
            cite: citeText,
          });
        } else {
          blocks.push({ type: 'quote', text: quoteLines.join(' ') });
        }
      } else if (/^\*[^*]+\*$/.test(line) && (line.length < 48 || /^\*—\s+/.test(line))) {
        blocks.push({ type: 'signature', text: line.slice(1, -1).trim() });
        i += 1;
      } else {
        blocks.push({ type: 'paragraph', text: line });
        i += 1;
      }
    }
    return blocks;
  }

  function buildBlockNode(block) {
    if (block.type === 'epigraph') {
      return createEpigraphElement(block.epigraph);
    }
    if (block.type === 'polaroid') {
      const fig = document.createElement('figure');
      let srcHash = 0;
      for (let idx = 0; idx < block.src.length; idx += 1) {
        srcHash = (srcHash + block.src.charCodeAt(idx)) % 17;
      }
      fig.className = `diary-polaroid is-style-${block.style || 'warm'}${
        srcHash % 2 === 1 ? ' is-tilt-alt' : ''
      }`;

      const photoMeta =
        (window.DIARY_PHOTO_META && window.DIARY_PHOTO_META[block.src]) || null;
      const isLandscape = photoMeta ? photoMeta.w >= photoMeta.h * 1.05 : false;
      fig.classList.add(isLandscape ? 'is-landscape' : 'is-portrait');

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'diary-polaroid__card';
      card.setAttribute('data-lightbox-src', block.src);
      card.setAttribute('data-lightbox-caption', block.caption || block.alt || '');
      card.setAttribute('data-lightbox-style', block.style || 'warm');
      card.setAttribute(
        'aria-label',
        `Perbesar foto kenangan: ${block.caption || block.alt || 'Potret'}`
      );

      const frame = document.createElement('span');
      frame.className = 'diary-polaroid__media';
      const targetH = isLandscape ? 144 : 160;
      const ratio =
        photoMeta && photoMeta.w && photoMeta.h
          ? photoMeta.w / photoMeta.h
          : isLandscape
          ? 16 / 9
          : 3 / 4;
      const calcW = Math.max(104, Math.min(268, Math.round(targetH * ratio)));
      frame.style.setProperty('--photo-w', `${calcW}px`);
      frame.style.setProperty('--photo-h', `${targetH}px`);
      frame.style.setProperty(
        '--photo-ar',
        photoMeta ? `${photoMeta.w} / ${photoMeta.h}` : isLandscape ? '16 / 9' : '3 / 4'
      );

      const resolvedSrc = resolveImageAssetUrl(block.src);

      const img = document.createElement('img');
      img.className = 'diary-polaroid__img';
      img.src = resolvedSrc;
      img.alt = block.alt || block.caption || 'Foto kenangan';
      if (photoMeta) {
        img.width = photoMeta.w;
        img.height = photoMeta.h;
      }
      img.loading = 'eager';
      img.draggable = false;

      frame.appendChild(img);
      card.appendChild(frame);

      if (block.caption) {
        const cap = document.createElement('span');
        cap.className = 'diary-polaroid__caption';
        cap.textContent = block.caption;
        card.appendChild(cap);
      }

      fig.appendChild(card);
      return fig;
    }
    if (block.type === 'sketch') {
      const fig = document.createElement('figure');
      fig.className = 'diary-sketch';
      fig.setAttribute('data-lightbox-src', block.src);
      fig.setAttribute('data-lightbox-caption', block.alt || '');
      fig.setAttribute('data-lightbox-style', 'sketch');

      const frame = document.createElement('div');
      frame.className = 'diary-sketch__frame';

      const img = document.createElement('img');
      img.className = 'diary-sketch__img';
      const resolvedSrc =
        (window.DIARY_SKETCH_ASSETS && window.DIARY_SKETCH_ASSETS[block.src]) ||
        block.src;
      img.src = resolvedSrc;
      img.alt = block.alt;
      img.loading = 'eager';
      img.draggable = false;

      frame.appendChild(img);
      fig.appendChild(frame);
      return fig;
    }
    if (block.type === 'hr') {
      const hr = document.createElement('hr');
      hr.className = 'page-hr';
      return hr;
    }
    if (block.type === 'subheading') {
      const h3 = document.createElement('h3');
      h3.className = 'page-subheading';
      h3.textContent = block.text;
      return h3;
    }
    if (block.type === 'literary-quote') {
      const card = document.createElement('blockquote');
      card.className = 'literary-quote-card';

      const textP = document.createElement('p');
      textP.className = 'literary-quote-card__text';
      appendFormattedInlineText(textP, block.quote);

      const foot = document.createElement('div');
      foot.className = 'quote-card-foot';

      const citeP = document.createElement('p');
      citeP.className = 'literary-quote-card__cite';
      appendFormattedInlineText(citeP, block.cite);

      const plainQuote = String(block.quote || '').replace(/[*_]+/g, '').replace(/^[“"]|[”"]$/g, '').trim();
      const plainCite = String(block.cite || '').replace(/[*_]+/g, '').trim();
      foot.appendChild(citeP);
      foot.appendChild(createQuoteExportButton(plainQuote, plainCite, 'Catatan Sastra · Diary 2026'));

      card.appendChild(textP);
      card.appendChild(foot);
      return card;
    }
    if (block.type === 'quote') {
      const bq = document.createElement('blockquote');
      bq.className = 'page-blockquote';
      appendFormattedInlineText(bq, block.text);
      return bq;
    }
    if (block.type === 'signature') {
      const p = document.createElement('p');
      p.className = 'page-paragraph is-signature';
      p.textContent = block.text;
      return p;
    }
    const p = document.createElement('p');
    p.className = 'page-paragraph';
    appendFormattedInlineText(p, block.text);
    return p;
  }

  function measureContentOverflow(nodes, maxHeight) {
    el.measureBox.innerHTML = '';
    for (const n of nodes) {
      el.measureBox.appendChild(n);
    }
    return el.measureBox.scrollHeight > maxHeight;
  }

  function splitParagraphToFit(text, currentBlocks, maxHeight, makeNode) {
    const words = text.split(/\s+/);
    if (words.length <= 1) {
      return { fitText: '', restText: text };
    }

    let low = 1;
    let high = words.length;
    let best = 0;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const candidateText = words.slice(0, mid).join(' ');
      const testNodes = [
        ...currentBlocks.map((b) => b.cloneNode(true)),
        makeNode(candidateText),
      ];
      if (!measureContentOverflow(testNodes, maxHeight)) {
        best = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    if (best === 0) {
      return { fitText: '', restText: text };
    }

    return {
      fitText: words.slice(0, best).join(' '),
      restText: words.slice(best).join(' '),
    };
  }

  function buildTocRowElement(entry, pageNumText) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toc-page-item';
    btn.setAttribute('data-jump-entry', entry.id);

    const info = document.createElement('span');
    info.className = 'toc-page-item__info';

    const titleSpan = document.createElement('span');
    titleSpan.className = 'toc-page-item__title';
    titleSpan.textContent = entry.title;

    const subSpan = document.createElement('span');
    subSpan.className = 'toc-page-item__sub';
    const metaParts = [entry.dateDisplay || formatIndonesianDate(entry.date)];
    if (entry.mood) metaParts.push(entry.mood);
    subSpan.textContent = metaParts.join(' · ');

    info.appendChild(titleSpan);
    info.appendChild(subSpan);

    const numSpan = document.createElement('span');
    numSpan.className = 'toc-page-item__num';
    numSpan.textContent = pageNumText;

    btn.appendChild(info);
    btn.appendChild(numSpan);
    return btn;
  }

  function buildFlyleafPage() {
    const totalWords = state.book.entries.reduce(
      (sum, e) => sum + countWords(e.content),
      0
    );

    const wrap = document.createElement('div');
    wrap.className = 'flyleaf';

    const ornament = document.createElement('div');
    ornament.className = 'flyleaf__ornament';
    ornament.textContent = '✦  ·  ✦';

    const edition = document.createElement('p');
    edition.className = 'flyleaf__edition';
    edition.textContent = state.book.edition || 'Edisi Memoar Pribadi';

    const h1 = document.createElement('h1');
    h1.className = 'flyleaf__title';
    h1.textContent = state.book.bookTitle || 'DIARY 2026';

    const sub = document.createElement('p');
    sub.className = 'flyleaf__subtitle';
    sub.textContent = state.book.subtitle || '';

    const div = document.createElement('div');
    div.className = 'flyleaf__divider';

    wrap.appendChild(ornament);
    wrap.appendChild(edition);
    wrap.appendChild(h1);
    wrap.appendChild(sub);
    wrap.appendChild(div);

    if (state.book.flyleafQuote && state.book.flyleafQuote.quote) {
      const fq = document.createElement('div');
      fq.className = 'flyleaf-quote';

      const fqText = document.createElement('p');
      fqText.className = 'flyleaf-quote__text';
      fqText.textContent = `“${state.book.flyleafQuote.quote}”`;

      const fqCite = document.createElement('p');
      fqCite.className = 'flyleaf-quote__cite';
      const parts = [state.book.flyleafQuote.author];
      if (state.book.flyleafQuote.book) parts.push(state.book.flyleafQuote.book);
      fqCite.textContent = `— ${parts.join(', ')}`;

      fq.appendChild(fqText);
      fq.appendChild(fqCite);
      wrap.appendChild(fq);
    }

    const meta = document.createElement('p');
    meta.className = 'flyleaf__meta';
    meta.innerHTML = `Ditulis oleh <strong>${escapeHtml(
      state.book.author || 'Riski'
    )}</strong><br/>${state.book.entries.length} bab · ${formatNumberId(
      totalWords
    )} kata`;

    wrap.appendChild(meta);

    return {
      kind: 'flyleaf',
      headChapter: 'Halaman Judul',
      headDate: '2026',
      entryId: null,
      isEntryStart: false,
      nodes: [wrap],
    };
  }

  function paginateBook() {
    const bodyWidth = el.leftBody.clientWidth;
    const bodyHeight = el.leftBody.clientHeight;
    if (bodyWidth < 80 || bodyHeight < 80) {
      return;
    }

    el.measureBox.style.width = `${bodyWidth}px`;
    const maxHeight = Math.max(120, bodyHeight - 6);

    const flyleafPage = buildFlyleafPage();

    const tocPagesPlaceholder = paginateTocEntries(
      state.book.entries,
      {},
      maxHeight
    );
    const tocPageCount = tocPagesPlaceholder.length;
    const timelinePageCount = 1;
    const moodArcPageCount = 1;
    const galleryPages = buildGalleryPages(maxHeight);

    const entryStartPages = {};
    const entryPages = [];
    let runningPageNumber =
      1 + tocPageCount + timelinePageCount + moodArcPageCount + galleryPages.length + 1;

    for (const entry of state.book.entries) {
      entryStartPages[entry.id] = runningPageNumber;
      const pagesForEntry = paginateSingleEntry(entry, maxHeight);
      for (const p of pagesForEntry) {
        entryPages.push(p);
        runningPageNumber += 1;
      }
    }

    const tocPages = paginateTocEntries(
      state.book.entries,
      entryStartPages,
      maxHeight
    );
    const timelinePage = buildTimelinePage(entryStartPages);
    const moodArcPage = buildMoodArcPage(entryStartPages);
    const poemPages = buildPoemPages(maxHeight);
    const capsulePage = buildTimeCapsulePage();
    const replyPage = buildReaderReplyPage();
    const authorQuotesPages = buildAuthorQuotesPages(maxHeight);

    const beforeQuotes = [
      flyleafPage,
      ...tocPages,
      timelinePage,
      moodArcPage,
      ...galleryPages,
      ...entryPages,
      ...poemPages,
      capsulePage,
      replyPage,
    ];

    if ((beforeQuotes.length + authorQuotesPages.length) % 2 === 1 && isDesktopSpread()) {
      beforeQuotes.push(buildColophonPage());
    }

    const allPages = [...beforeQuotes, ...authorQuotesPages];

    state.pages = allPages;
    state.entryStartPages = entryStartPages;
    state.lastPaginatedWidth = window.innerWidth;
    state.lastPaginatedHeight = window.innerHeight;
  }

  function paginateTocEntries(entries, startPageMap, maxHeight) {
    const pages = [];
    let currentNodes = [];

    const heading = document.createElement('h2');
    heading.className = 'toc-page-heading';
    heading.textContent = 'Daftar Isi';
    currentNodes.push(heading);

    for (const entry of entries) {
      const pageLabel = startPageMap[entry.id]
        ? `Hal. ${startPageMap[entry.id]}`
        : 'Hal. 99';
      const row = buildTocRowElement(entry, pageLabel);

      const candidate = [
        ...currentNodes.map((n) => n.cloneNode(true)),
        row.cloneNode(true),
      ];
      if (measureContentOverflow(candidate, maxHeight) && currentNodes.length > 0) {
        pages.push({
          kind: 'toc',
          headChapter: 'Daftar Isi',
          headDate: '2026',
          entryId: null,
          isEntryStart: false,
          nodes: currentNodes,
        });
        currentNodes = [row];
      } else {
        currentNodes.push(row);
      }
    }

    if (currentNodes.length > 0) {
      pages.push({
        kind: 'toc',
        headChapter: 'Daftar Isi',
        headDate: '2026',
        entryId: null,
        isEntryStart: false,
        nodes: currentNodes,
      });
    }

    return pages;
  }

  function buildColophonPage() {
    const totalWords = state.book.entries.reduce(
      (sum, e) => sum + countWords(e.content),
      0
    );
    const totalSketches = collectAllSketches().length;
    const totalSongs = (state.localTracks && state.localTracks.length) || 116;

    const wrap = document.createElement('div');
    wrap.className = 'colophon-page blank-endpaper';

    wrap.innerHTML = `
      <div class="colophon-ornament" aria-hidden="true">✦ · ✦</div>
      <p class="colophon-kicker">Kolofon · Akhir Edisi 2026</p>
      <h2 class="colophon-title">Jejak Satu Tahun</h2>
      <div class="colophon-rule" aria-hidden="true"></div>
      <p class="colophon-body">
        Buku ini ditulis sebagai ruang pulang yang jujur sepanjang 2026—menyimpan hari-hari yang datar, perayaan kecil, keberanian untuk menyayangi, hingga kedewasaan untuk belajar menerima dan melepaskan dengan tenang.
      </p>
      <div class="colophon-stats">
        <div class="colophon-stat">
          <span class="colophon-stat__val">${state.book.entries.length}</span>
          <span class="colophon-stat__lbl">Bab Kisah</span>
        </div>
        <div class="colophon-stat">
          <span class="colophon-stat__val">${formatNumberId(totalWords)}</span>
          <span class="colophon-stat__lbl">Kata Tertulis</span>
        </div>
        <div class="colophon-stat">
          <span class="colophon-stat__val">${totalSketches}</span>
          <span class="colophon-stat__lbl">Sketsa &amp; Foto</span>
        </div>
        <div class="colophon-stat">
          <span class="colophon-stat__val">${totalSongs}</span>
          <span class="colophon-stat__lbl">Lagu Pengiring</span>
        </div>
      </div>
      <p class="colophon-dedication">
        Terima kasih sudah membaca sampai lembaran ini. Di halaman sebelah kanan tersimpan intisari pelajaran dari seluruh perjalanan 2026.
      </p>
    `;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-action btn-action--primary';
    btn.textContent = 'Tulis Catatan Baru';
    wrap.appendChild(btn);

    return {
      kind: 'colophon',
      headChapter: 'Catatan Edisi',
      headDate: 'Kolofon 2026',
      entryId: null,
      isEntryStart: false,
      nodes: [wrap],
    };
  }

  function paginateSingleEntry(entry, maxHeight) {
    const blocks = parseEntryBlocks(entry);
    const pages = [];

    let currentNodes = [createEntryHeaderElement(entry)];
    let currentTypes = ['entry-header'];
    let isFirstPageOfEntry = true;
    let lastWasSubheading = false;
    let lastWasQuoteLeadIn = false;

    const pushCurrentPage = ({ trimTrailingHr = true } = {}) => {
      if (trimTrailingHr) {
        while (currentTypes.length > 0 && currentTypes[currentTypes.length - 1] === 'hr') {
          currentNodes.pop();
          currentTypes.pop();
        }
      }
      if (currentNodes.length === 0) {
        lastWasSubheading = false;
        lastWasQuoteLeadIn = false;
        return;
      }
      pages.push({
        kind: 'entry',
        headChapter: entry.chapterTag || 'Catatan',
        headDate: entry.dateDisplay || formatIndonesianDate(entry.date),
        entryId: entry.id,
        isEntryStart: isFirstPageOfEntry,
        nodes: currentNodes,
        _blockTypes: currentTypes,
      });
      isFirstPageOfEntry = false;
      currentNodes = [];
      currentTypes = [];
      lastWasSubheading = false;
      lastWasQuoteLeadIn = false;
    };

    let idx = 0;
    while (idx < blocks.length) {
      const block = blocks[idx];

      // Never start a page with a horizontal rule
      if (currentNodes.length === 0 && block.type === 'hr') {
        idx += 1;
        continue;
      }

      const node = buildBlockNode(block);

      const candidate = [
        ...currentNodes.map((n) => n.cloneNode(true)),
        node.cloneNode(true),
      ];
      const overflows = measureContentOverflow(candidate, maxHeight);

      if (!overflows) {
        currentNodes.push(node);
        currentTypes.push(block.type);
        lastWasSubheading = block.type === 'subheading';
        lastWasQuoteLeadIn =
          block.type === 'paragraph' && block.text.trim().endsWith(':');
        idx += 1;
        continue;
      }

      // If a divider overflows, the page break already separates sections cleanly
      if (block.type === 'hr') {
        if (currentNodes.length > 0) {
          pushCurrentPage();
        }
        idx += 1;
        continue;
      }

      if (lastWasSubheading && currentNodes.length > 1) {
        const orphanedSubheading = currentNodes.pop();
        const orphanedType = currentTypes.pop();
        pushCurrentPage();
        currentNodes.push(orphanedSubheading);
        currentTypes.push(orphanedType);
        lastWasSubheading = true;
        continue;
      }

      if (
        lastWasQuoteLeadIn &&
        (block.type === 'literary-quote' || block.type === 'quote') &&
        currentNodes.length > 1
      ) {
        const orphanedLeadIn = currentNodes.pop();
        const orphanedType = currentTypes.pop();
        pushCurrentPage();
        currentNodes.push(orphanedLeadIn);
        currentTypes.push(orphanedType);
        lastWasQuoteLeadIn = true;
        continue;
      }

      if (block.type === 'paragraph' || block.type === 'quote') {
        const makeNode = (txt) => buildBlockNode({ type: block.type, text: txt });
        const { fitText, restText } = splitParagraphToFit(
          block.text,
          currentNodes,
          maxHeight,
          makeNode
        );

        if (
          fitText &&
          (currentNodes.length === 0 || fitText.split(/\s+/).length >= 12)
        ) {
          currentNodes.push(makeNode(fitText));
          currentTypes.push(block.type);
          pushCurrentPage({ trimTrailingHr: false });
          blocks[idx] = { type: block.type, text: restText };
          continue;
        }
      }

      if (currentNodes.length > 0) {
        pushCurrentPage();
      } else {
        currentNodes.push(node);
        currentTypes.push(block.type);
        idx += 1;
      }
    }

    if (currentNodes.length > 0) {
      pushCurrentPage();
    }

    // Fold any trailing sparse page that holds only hr / signature back onto the previous page
    const substantiveTypes = new Set([
      'entry-header',
      'paragraph',
      'quote',
      'literary-quote',
      'subheading',
      'sketch',
      'polaroid',
      'epigraph',
    ]);
    while (pages.length >= 2) {
      const last = pages[pages.length - 1];
      const types = last._blockTypes || [];
      const hasSubstance = types.some((t) => substantiveTypes.has(t));
      if (hasSubstance) break;
      const prev = pages[pages.length - 2];
      last.nodes.forEach((n, i) => {
        if (types[i] !== 'hr') {
          prev.nodes.push(n);
          prev._blockTypes = prev._blockTypes || [];
          prev._blockTypes.push(types[i]);
        }
      });
      pages.pop();
    }

    // Balance any sparse 1-2 line trailing closing page (<= 28 words without media)
    if (pages.length >= 2) {
      const last = pages[pages.length - 1];
      const prev = pages[pages.length - 2];
      const lastTypes = last._blockTypes || [];
      const hasMedia = lastTypes.some((t) =>
        t === 'sketch' || t === 'polaroid' || t === 'literary-quote' || t === 'entry-header'
      );
      const lastWords = last.nodes
        .map((n) => (n.textContent || '').trim())
        .join(' ')
        .split(/\s+/)
        .filter(Boolean).length;

      if (!hasMedia && lastWords <= 28 && prev.nodes.length >= 2) {
        const prevTypes = prev._blockTypes || [];
        const borrowedNode = prev.nodes[prev.nodes.length - 1];
        const borrowedType = prevTypes[prevTypes.length - 1];
        if (borrowedType !== 'entry-header' && borrowedType !== 'epigraph') {
          const candidate = [
            borrowedNode.cloneNode(true),
            ...last.nodes.map((n) => n.cloneNode(true)),
          ];
          if (!measureContentOverflow(candidate, maxHeight)) {
            prev.nodes.pop();
            prevTypes.pop();
            last.nodes.unshift(borrowedNode);
            lastTypes.unshift(borrowedType);
          }
        }
      }
    }

    // Strip internal _blockTypes metadata
    for (const p of pages) {
      delete p._blockTypes;
    }

    return pages;
  }

  const TIMELINE_MILESTONES = [
    {
      period: 'Jan – Mar',
      title: 'Tahun yang Datar & Pulang ke Diri',
      sub: 'Prolog — Belajar menerima sunyi dengan jujur',
      entryId: 'pembuka-2026',
    },
    {
      period: '29 Maret',
      title: 'Usia 21 Tahun, Lebaran & Tiga Kue',
      sub: 'Kejutan keponakan 26 & 29 Mar + keluarga Divisi MC KSE',
      entryId: 'maret-ulang-tahun-2026',
    },
    {
      period: 'April',
      title: 'Berdamai & Memilih Diri Sendiri',
      sub: 'Melepaskan beban lama, menata ulang arah langkah',
      entryId: 'april-2026',
    },
    {
      period: 'Agustus',
      title: 'Rumah Kedua: KSE UINSU',
      sub: 'Kembali bertumbuh di tengah keluarga paguyuban',
      entryId: 'agustus-2026',
    },
    {
      period: 'Oktober · Awal',
      title: 'Rapat Kerja & Suara Malam',
      sub: 'Pandangan pertama di PKSE dan hangat telepon',
      entryId: 'oktober-2026',
    },
    {
      period: 'Oktober · Kencan',
      title: 'Layar Bioskop & Semangkuk Bakso',
      sub: 'Seporsi Mie Ayam Sebelum Mati & Bakso Masa Sekolah',
      entryId: 'oktober-2026',
    },
    {
      period: 'Oktober · Surat',
      title: 'Untuk Kamu & Terima Kasih',
      sub: 'Menyimpan kenangan singkat secara terhormat',
      entryId: 'untuk-kamu-2026',
    },
    {
      period: '1 Desember',
      title: 'Magrib & Pesan yang Mengetuk',
      sub: '“Bangg, minggu ini kse” — harapan tetap menyala',
      entryId: 'desember-kesempatan-2026',
    },
    {
      period: '6 Desember',
      title: 'Naila · Pelabuhan yang Kutemukan',
      sub: 'Buket bunga, 3726 MDPL, kedai kopi & “Aku diterima”',
      entryId: 'desember-pelabuhanku-2026',
    },
    {
      period: '14 Desember',
      title: 'Harapan 2026 — Mari Kita Ke Sana',
      sub: 'Merayakan hari-hari sederhana & mimpi menuju 2027',
      entryId: 'akhir-2026-kita-ke-sana',
    },
    {
      period: '20 Desember',
      title: 'Takdir yang Kusyukuri & Belajar Menjaga',
      sub: 'Tentang sebuah tanggal, hal kecil & memberi ruang',
      entryId: 'desember-20-2026',
    },
    {
      period: '20–21 Des',
      title: 'Orang Terindah Jatuh Kepada Kamu',
      sub: 'Persembahan khusus & 5 sketsa potret Naila Salsabila',
      entryId: 'orang-terindah-2026',
    },
    {
      period: '21 Desember',
      title: 'Ketika Kehangatan Berubah Senyap',
      sub: 'Malam sunyi, penyesalan jujur & mengakui kelalaian',
      entryId: 'desember-21-senyap-2026',
    },
    {
      period: '22 Desember',
      title: 'Melepaskan Permata & Janji Abadi',
      sub: 'Akhir fase cinta masa remaja & tekad memperbaiki diri',
      entryId: 'desember-22-melepaskan-2026',
    },
    {
      period: '23 Desember',
      title: 'Penutup Resmi Diary 2026',
      sub: 'Syukur, KSE Aksantara & Abhyudaya, Naila & langkah ke 2027',
      entryId: 'desember-23-penutup-2026',
    },
    {
      period: 'The End 2026',
      title: 'Menerima Segala Rasa & Bersatu dalam Doa',
      sub: 'Menitipkan seluruh kejadian 2026 dan yang hilang kepada Sang Kuasa',
      entryId: 'the-end-2026-doa',
    },
  ];

  function buildTimelinePage(entryStartPages = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'timeline-spread';

    const kicker = document.createElement('p');
    kicker.className = 'timeline-spread__kicker';
    kicker.textContent = 'Peta Perjalanan Satu Tahun';

    const heading = document.createElement('h2');
    heading.className = 'timeline-spread__heading';
    heading.textContent = 'Jejak 2026';

    const list = document.createElement('div');
    list.className = 'timeline-track';

    for (const item of TIMELINE_MILESTONES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'timeline-node';
      btn.setAttribute('data-jump-entry', item.entryId);

      const dot = document.createElement('span');
      dot.className = 'timeline-node__dot';
      dot.setAttribute('aria-hidden', 'true');

      const content = document.createElement('span');
      content.className = 'timeline-node__content';

      const topRow = document.createElement('span');
      topRow.className = 'timeline-node__top';

      const period = document.createElement('span');
      period.className = 'timeline-node__period';
      period.textContent = item.period;

      const pg = document.createElement('span');
      pg.className = 'timeline-node__page';
      const pNum = entryStartPages[item.entryId];
      pg.textContent = pNum ? `Hal. ${pNum}` : 'Lihat';

      topRow.appendChild(period);
      topRow.appendChild(pg);

      const title = document.createElement('span');
      title.className = 'timeline-node__title';
      title.textContent = item.title;

      const sub = document.createElement('span');
      sub.className = 'timeline-node__sub';
      sub.textContent = item.sub;

      content.appendChild(topRow);
      content.appendChild(title);
      content.appendChild(sub);

      btn.appendChild(dot);
      btn.appendChild(content);
      list.appendChild(btn);
    }

    wrap.appendChild(kicker);
    wrap.appendChild(heading);
    wrap.appendChild(list);

    return {
      kind: 'timeline',
      headChapter: 'Jejak 2026',
      headDate: 'Linimasa',
      entryId: null,
      isEntryStart: false,
      nodes: [wrap],
    };
  }

  function collectAllSketches() {
    const items = [];
    const seen = new Set();
    for (const entry of state.book.entries || []) {
      const blocks = parseEntryBlocks(entry);
      for (const b of blocks) {
        if ((b.type === 'sketch' || b.type === 'polaroid') && b.src && !seen.has(b.src)) {
          seen.add(b.src);
          items.push({
            src: b.src,
            caption: b.caption || b.alt || entry.title,
            style: b.type === 'polaroid' ? b.style || 'warm' : 'sketch',
            entryId: entry.id,
            chapterTag: entry.chapterTag || 'Catatan',
            entryTitle: entry.title,
          });
        }
      }
    }
    return items;
  }

  function buildMoodArcPath(pts) {
    if (!pts.length) return '';
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = ((p0.x + p1.x) / 2).toFixed(1);
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  }

  function buildMoodArcPage(entryStartPages = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'mood-arc-page';

    const kicker = document.createElement('p');
    kicker.className = 'timeline-spread__kicker';
    kicker.textContent = 'Peta Suasana Hati Sepanjang Tahun';

    const heading = document.createElement('h2');
    heading.className = 'timeline-spread__heading';
    heading.textContent = 'Ritme Perasaan 2026';

    const subtitle = document.createElement('p');
    subtitle.className = 'mood-arc-sub';
    subtitle.textContent =
      'Ketuk titik bulan pada kurva di bawah untuk melompat langsung ke bab kenangannya.';

    const lineD = buildMoodArcPath(MOOD_ARC_POINTS);
    const lastPt = MOOD_ARC_POINTS[MOOD_ARC_POINTS.length - 1];
    const firstPt = MOOD_ARC_POINTS[0];
    const areaD = `${lineD} L ${lastPt.x} 142 L ${firstPt.x} 142 Z`;

    const svgWrap = document.createElement('div');
    svgWrap.className = 'mood-arc-chart';

    const dotsMarkup = MOOD_ARC_POINTS.map((pt) => {
      const pg = entryStartPages[pt.entryId] ? `Hal. ${entryStartPages[pt.entryId]}` : '';
      const tip = `${pt.label}${pg ? ` (${pg})` : ''}`;
      return `
        <g class="mood-arc-node" data-jump-entry="${escapeHtml(pt.entryId)}" role="button" tabindex="0" aria-label="${escapeHtml(tip)}">
          <title>${escapeHtml(tip)}</title>
          <circle class="mood-arc-halo" cx="${pt.x}" cy="${pt.y}" r="9"></circle>
          <circle class="mood-arc-dot" cx="${pt.x}" cy="${pt.y}" r="4.5"></circle>
          <text class="mood-arc-month" x="${pt.x}" y="156" text-anchor="middle">${escapeHtml(pt.month)}</text>
        </g>
      `;
    }).join('');

    svgWrap.innerHTML = `
      <svg class="mood-arc-svg" viewBox="0 0 360 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kurva ritme perasaan sepanjang 2026">
        <defs>
          <linearGradient id="moodArcFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="currentColor" stop-opacity="0.22"></stop>
            <stop offset="100%" stop-color="currentColor" stop-opacity="0.01"></stop>
          </linearGradient>
        </defs>
        <line class="mood-arc-grid" x1="36" y1="32" x2="352" y2="32"></line>
        <line class="mood-arc-grid" x1="36" y1="78" x2="352" y2="78"></line>
        <line class="mood-arc-grid" x1="36" y1="124" x2="352" y2="124"></line>
        <text class="mood-arc-axis" x="3" y="34">Berbinar</text>
        <text class="mood-arc-axis" x="3" y="80">Hangat</text>
        <text class="mood-arc-axis" x="3" y="126">Sunyi</text>
        <path class="mood-arc-area" d="${areaD}" fill="url(#moodArcFillGrad)"></path>
        <path class="mood-arc-line" d="${lineD}"></path>
        ${dotsMarkup}
      </svg>
    `;

    const legend = document.createElement('div');
    legend.className = 'mood-arc-legend';
    for (const pt of MOOD_ARC_POINTS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-arc-chip';
      btn.setAttribute('data-jump-entry', pt.entryId);
      btn.innerHTML = `<span class="mood-arc-chip__m">${escapeHtml(pt.month)}</span><span class="mood-arc-chip__t">${escapeHtml(pt.mood)}</span>`;
      legend.appendChild(btn);
    }

    const totalWords = (state.book.entries || []).reduce(
      (sum, e) => sum + countWords(e.content),
      0
    );
    const totalSketches = collectAllSketches().length;
    const totalSongs =
      state.localTracks.length ||
      (Array.isArray(window.DIARY_MUSIC_CATALOG) ? window.DIARY_MUSIC_CATALOG.length : 56);

    const colophon = document.createElement('div');
    colophon.className = 'mood-colophon';
    colophon.innerHTML = `
      <div class="mood-stat"><strong>${state.book.entries.length}</strong><span>Bab Cerita</span></div>
      <div class="mood-stat"><strong>${totalSketches}</strong><span>Sketsa Pensil</span></div>
      <div class="mood-stat"><strong>${totalSongs}</strong><span>Lagu Pengiring</span></div>
      <div class="mood-stat"><strong>${formatNumberId(totalWords)}</strong><span>Total Kata</span></div>
    `;

    wrap.appendChild(kicker);
    wrap.appendChild(heading);
    wrap.appendChild(subtitle);
    wrap.appendChild(svgWrap);
    wrap.appendChild(legend);
    wrap.appendChild(colophon);

    return {
      kind: 'mood-arc',
      headChapter: 'Ritme 2026',
      headDate: 'Kurva Rasa',
      entryId: null,
      isEntryStart: false,
      nodes: [wrap],
    };
  }

  function buildGalleryPages(maxHeight) {
    const sketches = collectAllSketches();
    if (!sketches.length) return [];

    const perPage = maxHeight < 410 ? 4 : 6;
    const totalPages = Math.ceil(sketches.length / perPage);
    const pages = [];

    for (let pageIdx = 0; pageIdx < totalPages; pageIdx += 1) {
      const slice = sketches.slice(pageIdx * perPage, (pageIdx + 1) * perPage);
      const wrap = document.createElement('div');
      wrap.className = 'sketch-gallery-page';

      if (pageIdx === 0) {
        const kicker = document.createElement('p');
        kicker.className = 'timeline-spread__kicker';
        kicker.textContent = `Koleksi ${sketches.length} Sketsa Pensil`;

        const heading = document.createElement('h2');
        heading.className = 'timeline-spread__heading';
        heading.textContent = 'Album Sketsa 2026';

        wrap.appendChild(kicker);
        wrap.appendChild(heading);
      } else {
        const cont = document.createElement('p');
        cont.className = 'gallery-cont-kicker';
        cont.textContent = `Album Sketsa 2026 · Lembar ${pageIdx + 1} dari ${totalPages}`;
        wrap.appendChild(cont);
      }

      const grid = document.createElement('div');
      grid.className = 'gallery-grid';

      for (const item of slice) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'gallery-thumb';
        card.setAttribute('data-lightbox-src', item.src);
        card.setAttribute('data-lightbox-caption', item.caption);
        card.setAttribute('data-lightbox-style', item.style);
        card.setAttribute('data-lightbox-entry', item.entryId);
        card.setAttribute('aria-label', `Lihat sketsa ${item.chapterTag}: ${item.caption}`);

        const media = document.createElement('span');
        media.className = 'gallery-thumb__media';

        const img = document.createElement('img');
        img.className = 'gallery-thumb__img';
        img.src = resolveImageAssetUrl(item.src);
        img.alt = item.caption;
        img.loading = 'lazy';
        img.draggable = false;

        media.appendChild(img);

        const tag = document.createElement('span');
        tag.className = 'gallery-thumb__tag';
        tag.textContent = item.chapterTag;

        const cap = document.createElement('span');
        cap.className = 'gallery-thumb__caption';
        cap.textContent = item.caption;

        card.appendChild(media);
        card.appendChild(tag);
        card.appendChild(cap);
        grid.appendChild(card);
      }

      wrap.appendChild(grid);

      pages.push({
        kind: 'gallery',
        headChapter: 'Album Sketsa',
        headDate: `${pageIdx + 1} / ${totalPages}`,
        entryId: null,
        isEntryStart: false,
        nodes: [wrap],
      });
    }

    return pages;
  }

  function buildPoemPages(maxHeight) {
    const header = document.createElement('div');
    header.className = 'poem-header';
    header.innerHTML = `
      <p class="poem-kicker">${escapeHtml(EPILOGUE_POEM.kicker)}</p>
      <h2 class="poem-title">${escapeHtml(EPILOGUE_POEM.title)}</h2>
      <div class="poem-rule" aria-hidden="true"></div>
    `;

    const stanzaNodes = EPILOGUE_POEM.stanzas.map((stanzaText) => {
      const p = document.createElement('p');
      p.className = 'poem-stanza';
      const lines = stanzaText.split('\n');
      lines.forEach((line, idx) => {
        if (idx > 0) p.appendChild(document.createElement('br'));
        p.appendChild(document.createTextNode(line));
      });
      return p;
    });

    const footer = document.createElement('div');
    footer.className = 'poem-footer';

    const sig = document.createElement('p');
    sig.className = 'poem-signature';
    sig.textContent = EPILOGUE_POEM.signature;

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'quote-export-btn poem-export-btn';
    exportBtn.setAttribute('data-export-card', 'poem');
    exportBtn.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg><span>Simpan Kartu Puisi (PNG)</span>';

    const recapBtn = document.createElement('button');
    recapBtn.type = 'button';
    recapBtn.className = 'recap-page-btn';
    recapBtn.setAttribute('data-launch-recap', 'close-and-play');
    recapBtn.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg><span>Tutup Buku &amp; Putar Film Recap 2026</span>';

    footer.appendChild(sig);
    footer.appendChild(exportBtn);
    footer.appendChild(recapBtn);

    const blocks = [header, ...stanzaNodes, footer];
    const pages = [];
    let currentNodes = [];

    for (const node of blocks) {
      const candidate = [
        ...currentNodes.map((n) => n.cloneNode(true)),
        node.cloneNode(true),
      ];
      if (measureContentOverflow(candidate, maxHeight) && currentNodes.length > 0) {
        const box = document.createElement('article');
        box.className = 'poem-page';
        currentNodes.forEach((n) => box.appendChild(n));
        pages.push({
          kind: 'poem',
          headChapter: 'Puisi Penutup',
          headDate: 'Epilog 2026',
          entryId: null,
          isEntryStart: false,
          nodes: [box],
        });
        currentNodes = [node];
      } else {
        currentNodes.push(node);
      }
    }

    if (currentNodes.length > 0) {
      // Never orphan the closing footer alone on its own page
      if (currentNodes.length === 1 && currentNodes[0] === footer && pages.length > 0) {
        const prevBox = pages[pages.length - 1].nodes[0];
        const prevStanzas = prevBox.querySelectorAll('.poem-stanza');
        if (prevStanzas.length >= 2) {
          currentNodes.unshift(prevStanzas[prevStanzas.length - 1]);
        }
      }
      const box = document.createElement('article');
      box.className = 'poem-page';
      currentNodes.forEach((n) => box.appendChild(n));
      pages.push({
        kind: 'poem',
        headChapter: 'Puisi Penutup',
        headDate: pages.length > 0 ? 'Epilog · Lanjutan' : 'Epilog 2026',
        entryId: null,
        isEntryStart: false,
        nodes: [box],
      });
    }

    return pages;
  }

  function buildAuthorQuotesPages(maxHeight) {
    const header = document.createElement('div');
    header.className = 'author-quotes-header';
    header.innerHTML = `
      <p class="author-quotes-kicker">${escapeHtml(AUTHOR_QUOTES_COLLECTION.kicker)}</p>
      <h2 class="author-quotes-title">${escapeHtml(AUTHOR_QUOTES_COLLECTION.title)}</h2>
      <div class="author-quotes-rule" aria-hidden="true"></div>
      <span class="author-quotes-mark" aria-hidden="true">“</span>
    `;

    const paragraphNodes = AUTHOR_QUOTES_COLLECTION.paragraphs.map((text, idx) => {
      const p = document.createElement('p');
      p.className = 'author-quotes-body-p';
      const isLast = idx === AUTHOR_QUOTES_COLLECTION.paragraphs.length - 1;
      p.textContent = isLast ? `${text}”` : text;
      return p;
    });

    const footer = document.createElement('div');
    footer.className = 'author-quotes-footer';

    const sig = document.createElement('p');
    sig.className = 'author-quotes-signature';
    sig.textContent = AUTHOR_QUOTES_COLLECTION.signature;

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'quote-export-btn poem-export-btn';
    exportBtn.setAttribute('data-export-card', 'author-quotes');
    exportBtn.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg><span>Simpan Kartu Quotes (PNG)</span>';

    const recapBtn = document.createElement('button');
    recapBtn.type = 'button';
    recapBtn.className = 'recap-page-btn';
    recapBtn.setAttribute('data-launch-recap', 'close-and-play');
    recapBtn.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg><span>Tutup Buku &amp; Putar Film Recap 2026</span>';

    footer.appendChild(sig);
    footer.appendChild(exportBtn);
    footer.appendChild(recapBtn);

    const blocks = [header, ...paragraphNodes, footer];
    const pages = [];
    let currentNodes = [];

    const flushPage = (isContinuation) => {
      const box = document.createElement('article');
      box.className = 'author-quotes-page';
      const frame = document.createElement('div');
      frame.className = 'author-quotes-frame';
      if (isContinuation) {
        const contKicker = document.createElement('p');
        contKicker.className = 'author-quotes-cont-kicker';
        contKicker.textContent = 'Quotes Riski · Lanjutan';
        frame.appendChild(contKicker);
      }
      currentNodes.forEach((n) => frame.appendChild(n));
      box.appendChild(frame);
      pages.push({
        kind: 'author-quotes',
        headChapter: 'Quotes Riski',
        headDate: isContinuation ? 'Halaman Terakhir' : 'Catatan 2026',
        entryId: null,
        isEntryStart: false,
        nodes: [box],
      });
    };

    for (const node of blocks) {
      const candidateWrap = document.createElement('div');
      candidateWrap.className = 'author-quotes-frame';
      currentNodes.forEach((n) => candidateWrap.appendChild(n.cloneNode(true)));
      candidateWrap.appendChild(node.cloneNode(true));
      const limitH = pages.length > 0 ? Math.max(120, maxHeight - 28) : Math.max(120, maxHeight - 8);
      if (measureContentOverflow([candidateWrap], limitH) && currentNodes.length > 0) {
        flushPage(pages.length > 0);
        currentNodes = [node];
      } else {
        currentNodes.push(node);
      }
    }

    if (currentNodes.length > 0) {
      if (currentNodes.length === 1 && currentNodes[0] === footer && pages.length > 0) {
        const prevFrame = pages[pages.length - 1].nodes[0].querySelector('.author-quotes-frame');
        const prevParas = prevFrame ? prevFrame.querySelectorAll('.author-quotes-body-p') : [];
        if (prevParas.length >= 2) {
          currentNodes.unshift(prevParas[prevParas.length - 1]);
        }
      }
      flushPage(pages.length > 0);
    }

    return pages;
  }

  function normalizeWhatsappNumber(raw) {
    const digits = String(raw || '').replace(/\D+/g, '');
    if (!digits) return '';
    const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
    if (normalized.length < 8 || normalized.length > 16) return '';
    return normalized;
  }

  function encodeReplyPayload({ senderName = '', message = '', date = '' }) {
    const payload = JSON.stringify({
      s: String(senderName || '').trim().slice(0, 60),
      m: String(message || '').trim().slice(0, 600),
      d: /^\d{4}-\d{2}-\d{2}$/.test(date || '') ? date : todayIsoLocal(),
    });
    const bytes = new TextEncoder().encode(payload);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 1) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeReplyPayload(encoded) {
    if (!encoded || typeof encoded !== 'string' || encoded.length > 2400) return null;
    try {
      const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
      const padLen = (4 - (padded.length % 4)) % 4;
      const bin = atob(padded + '='.repeat(padLen));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) {
        bytes[i] = bin.charCodeAt(i);
      }
      const text = new TextDecoder().decode(bytes);
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed.m !== 'string' || !parsed.m.trim()) return null;
      return {
        senderName: String(parsed.s || '').trim().slice(0, 60),
        message: String(parsed.m || '').trim().slice(0, 800),
        date: /^\d{4}-\d{2}-\d{2}$/.test(parsed.d || '') ? parsed.d : todayIsoLocal(),
      };
    } catch {
      return null;
    }
  }

  function buildPublicBookBaseUrl() {
    if (
      window.location &&
      (window.location.protocol === 'https:' || window.location.protocol === 'http:')
    ) {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return 'https://riskian293.github.io/diary-2026/';
  }

  function getActiveReplyWhatsappNumber() {
    if (state.giftWhatsappOverride) return state.giftWhatsappOverride;
    ensureBookHeirloomFields(state.book);
    return normalizeWhatsappNumber(state.book.giftConfig.whatsappNumber);
  }

  function buildShareableGiftLink() {
    const base = buildPublicBookBaseUrl();
    const wa = getActiveReplyWhatsappNumber();
    return wa ? `${base}?mode=hadiah&wa=${wa}` : `${base}?mode=hadiah`;
  }

  function isMobileTouchDevice() {
    try {
      return (
        /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '') ||
        (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
      );
    } catch {
      return false;
    }
  }

  function sendReaderReplyViaWhatsApp({ senderName, message, focusEl = null }) {
    const cleanMsg = String(message || '').trim();
    const cleanSender = String(senderName || '').trim();
    if (!cleanMsg) {
      showToast('Tuliskan dulu sepatah kata sebelum mengirim ke WhatsApp.');
      if (focusEl && typeof focusEl.focus === 'function') {
        try {
          focusEl.focus();
        } catch {}
      }
      return false;
    }

    ensureBookHeirloomFields(state.book);
    state.book.readerReply.senderName = cleanSender;
    state.book.readerReply.message = cleanMsg;
    state.book.readerReply.updatedAt = todayIsoLocal();
    saveLocalBook();

    const code = encodeReplyPayload({
      senderName: cleanSender,
      message: cleanMsg,
      date: todayIsoLocal(),
    });
    const envelopeUrl = `${buildPublicBookBaseUrl()}?balasan=${code}`;
    const waLines = [
      'Surat Balasan untuk Diary 2026',
      '',
      `“${cleanMsg}”`,
      cleanSender ? `— ${cleanSender}` : '— Pembaca Khusus',
      '',
      'Buka sebagai amplop surat di dalam bukumu:',
      envelopeUrl,
    ];
    const encodedText = encodeURIComponent(waLines.join('\n'));
    const waNumber = getActiveReplyWhatsappNumber();
    const targetUrl = waNumber
      ? `https://wa.me/${waNumber}?text=${encodedText}`
      : `https://api.whatsapp.com/send?text=${encodedText}`;

    showToast(
      waNumber
        ? 'Membuka WhatsApp Riski beserta tautan amplop surat buku.'
        : 'Membuka WhatsApp — pilih kontak Riski untuk mengirim surat balasan.'
    );

    if (isMobileTouchDevice()) {
      window.location.assign(targetUrl);
    } else {
      const opened = window.open(targetUrl, '_blank');
      if (opened) {
        try {
          opened.opener = null;
        } catch {}
      } else {
        window.location.assign(targetUrl);
      }
    }
    return true;
  }

  function updateReplyInboxBadge() {
    if (!el.btnReplyInbox || !el.replyInboxBadge) return;
    ensureBookHeirloomFields(state.book);
    const list = state.book.receivedReplies || [];
    const show = !state.giftMode && list.length > 0;
    el.btnReplyInbox.classList.toggle('is-hidden', !show);
    if (!show) return;
    const unread = list.filter((item) => !item.isRead).length;
    el.btnReplyInbox.classList.toggle('has-unread', unread > 0);
    el.replyInboxBadge.textContent = String(unread > 0 ? unread : list.length);
    el.replyInboxBadge.classList.remove('is-hidden');
  }

  function renderReplyNotificationModal() {
    if (!el.replyNotificationOverlay) return;
    ensureBookHeirloomFields(state.book);
    const list = state.book.receivedReplies || [];
    if (!list.length) {
      closeReplyNotificationModal();
      return;
    }
    state.replyModalIndex = Math.max(0, Math.min(state.replyModalIndex, list.length - 1));
    const item = list[state.replyModalIndex];
    state.replyDeleteArmed = false;
    if (el.btnDeleteIncomingReply) {
      el.btnDeleteIncomingReply.textContent = 'Hapus surat ini dari kotak masuk';
    }

    if (!item.isRead) {
      item.isRead = true;
      persistBook();
    }

    el.replyModalKicker.textContent = state.replyModalNewArrival
      ? 'Ada Surat Balasan Baru · Diary 2026'
      : 'Kotak Surat Balasan · Diary 2026';
    el.replyModalSender.textContent = item.senderName
      ? `Dari ${item.senderName}`
      : 'Dari Pembaca Khusus';
    el.replyModalDate.textContent = `Diterima · ${formatIndonesianDate(
      item.date || todayIsoLocal()
    )}`;
    el.replyModalBody.textContent = item.message || '';

    if (el.replyModalPager && el.replyModalCounter) {
      el.replyModalPager.classList.toggle('is-hidden', list.length <= 1);
      el.replyModalCounter.textContent = `${state.replyModalIndex + 1} / ${list.length}`;
      if (el.btnReplyPrev) el.btnReplyPrev.disabled = state.replyModalIndex <= 0;
      if (el.btnReplyNext) el.btnReplyNext.disabled = state.replyModalIndex >= list.length - 1;
    }

    updateReplyInboxBadge();
  }

  function openReplyNotificationModal(index = 0, { isNewArrival = false } = {}) {
    if (!el.replyNotificationOverlay) return;
    ensureBookHeirloomFields(state.book);
    if (!state.book.receivedReplies.length) {
      showToast('Belum ada surat balasan masuk di kotak surat.');
      return;
    }
    state.replyModalIndex = index;
    state.replyModalNewArrival = Boolean(isNewArrival);
    renderReplyNotificationModal();
    el.replyNotificationOverlay.classList.remove('is-hidden');
  }

  function closeReplyNotificationModal() {
    if (!el.replyNotificationOverlay) return;
    el.replyNotificationOverlay.classList.add('is-hidden');
    state.replyModalNewArrival = false;
    state.replyDeleteArmed = false;
  }

  function checkIncomingReplyFromUrl() {
    let encoded = '';
    try {
      const params = new URLSearchParams(window.location.search || '');
      encoded = params.get('balasan') || '';
    } catch {
      return;
    }
    if (!encoded) return;

    const decoded = decodeReplyPayload(encoded);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('balasan');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    } catch {
      // Ignore history API restrictions on file://
    }

    if (!decoded) {
      showToast('Tautan surat balasan tidak utuh atau rusak.');
      return;
    }

    ensureBookHeirloomFields(state.book);
    const replyId = hashPinSync(
      `${decoded.senderName}|${decoded.message}|${decoded.date}`
    );
    let idx = state.book.receivedReplies.findIndex((r) => r.id === replyId);
    if (idx === -1) {
      state.book.receivedReplies.unshift({
        id: replyId,
        senderName: decoded.senderName,
        message: decoded.message,
        date: decoded.date,
        receivedAt: new Date().toISOString(),
        isRead: false,
      });
      idx = 0;
      persistBook();
    }

    updateReplyInboxBadge();
    openReplyNotificationModal(idx, { isNewArrival: true });
    paginateAndRender();
  }

  function buildReaderReplyPage() {
    ensureBookHeirloomFields(state.book);
    const rr = state.book.readerReply;
    const inbox = state.book.receivedReplies || [];

    const wrap = document.createElement('div');
    wrap.className = 'reply-card';

    const stamp = document.createElement('div');
    stamp.className = 'reply-card__stamp';
    stamp.setAttribute('aria-hidden', 'true');
    stamp.textContent = 'POS · 2026';

    const kicker = document.createElement('p');
    kicker.className = 'capsule-kicker';
    kicker.textContent = state.giftMode
      ? 'Kartu Pos untuk Penulis'
      : 'Kartu Balasan & Kotak Surat';

    const title = document.createElement('h2');
    title.className = 'capsule-title';
    title.textContent = 'Jika Kamu Sampai di Lembar Ini';

    const desc = document.createElement('p');
    desc.className = 'reply-card__desc';
    desc.textContent = state.giftMode
      ? 'Tulis sepatah kata atau doa di bawah lalu tekan Kirim ke WhatsApp — balasanmu akan terkirim beserta tautan amplop surat yang langsung muncul di buku Riski.'
      : 'Pembaca Mode Hadiah dapat mengirim balasan lewat WhatsApp beserta tautan amplop surat. Saat tautan itu kamu buka, suratnya otomatis tersimpan di kotak masuk di bawah.';

    wrap.appendChild(stamp);
    wrap.appendChild(kicker);
    wrap.appendChild(title);
    wrap.appendChild(desc);

    if (!state.giftMode && inbox.length > 0) {
      const tray = document.createElement('div');
      tray.className = 'reply-inbox-tray';

      const trayHead = document.createElement('div');
      trayHead.className = 'reply-inbox-tray__head';
      trayHead.innerHTML = `<span>Surat Balasan Masuk (${inbox.length})</span>`;

      if (inbox.length > 2) {
        const allBtn = document.createElement('button');
        allBtn.type = 'button';
        allBtn.className = 'reply-inbox-tray__all';
        allBtn.setAttribute('data-open-reply-idx', '0');
        allBtn.textContent = 'Lihat Semua';
        trayHead.appendChild(allBtn);
      }

      tray.appendChild(trayHead);

      inbox.slice(0, 2).forEach((item, idx) => {
        const itemBtn = document.createElement('button');
        itemBtn.type = 'button';
        itemBtn.className = 'reply-inbox-item';
        itemBtn.setAttribute('data-open-reply-idx', String(idx));

        const top = document.createElement('span');
        top.className = 'reply-inbox-item__top';
        top.textContent = `${item.senderName || 'Pembaca Khusus'} · ${formatIndonesianDate(
          item.date || todayIsoLocal()
        )}`;

        const snippet = document.createElement('span');
        snippet.className = 'reply-inbox-item__msg';
        snippet.textContent = `“${item.message}”`;

        itemBtn.appendChild(top);
        itemBtn.appendChild(snippet);
        tray.appendChild(itemBtn);
      });

      wrap.appendChild(tray);
    }

    const nameLabel = document.createElement('label');
    nameLabel.className = 'capsule-compose-label';
    nameLabel.textContent = 'Dari (opsional)';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'reply-input';
    nameInput.maxLength = 60;
    nameInput.placeholder = 'Namamu atau inisial...';
    nameInput.value = rr.senderName || '';
    nameInput.setAttribute('data-reply-input', 'sender');

    const msgLabel = document.createElement('label');
    msgLabel.className = 'capsule-compose-label';
    msgLabel.textContent = 'Sepatah pesan untuk Riski';

    const ta = document.createElement('textarea');
    ta.className = 'capsule-textarea reply-textarea';
    ta.rows = !state.giftMode && inbox.length > 0 ? 3 : 4;
    ta.maxLength = 600;
    ta.placeholder = 'Tulis kesan singkat atau pesan hangatmu di sini...';
    ta.textContent = rr.message || '';
    ta.setAttribute('data-reply-input', 'message');

    const actions = document.createElement('div');
    actions.className = 'reply-actions';

    const waBtn = document.createElement('button');
    waBtn.type = 'button';
    waBtn.className = 'btn-action reply-btn reply-btn--wa';
    waBtn.setAttribute('data-reply-action', 'whatsapp');
    waBtn.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4Z"/></svg><span>Kirim ke WhatsApp</span>';

    const pngBtn = document.createElement('button');
    pngBtn.type = 'button';
    pngBtn.className = 'btn-secondary reply-btn';
    pngBtn.setAttribute('data-reply-action', 'png');
    pngBtn.textContent = 'Kartu Pos PNG';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn-secondary reply-btn';
    copyBtn.setAttribute('data-reply-action', 'copy');
    copyBtn.textContent = 'Salin';

    actions.appendChild(waBtn);
    actions.appendChild(pngBtn);
    actions.appendChild(copyBtn);

    const fsBtn = document.createElement('button');
    fsBtn.type = 'button';
    fsBtn.className = 'reply-fullscreen-link';
    fsBtn.setAttribute('data-reply-action', 'fullscreen');
    fsBtn.textContent = 'Tulis di Layar Penuh (Layar HP)';

    wrap.appendChild(fsBtn);
    wrap.appendChild(nameLabel);
    wrap.appendChild(nameInput);
    wrap.appendChild(msgLabel);
    wrap.appendChild(ta);
    wrap.appendChild(actions);

    return {
      kind: 'reader-reply',
      headChapter: 'Kartu Balasan',
      headDate: 'Untuk Riski',
      entryId: null,
      isEntryStart: false,
      nodes: [wrap],
    };
  }

  function openReplyComposeModal() {
    if (!el.replyComposeModal) return;
    ensureBookHeirloomFields(state.book);
    const rr = state.book.readerReply;
    if (el.replyModalSenderInput) el.replyModalSenderInput.value = rr.senderName || '';
    if (el.replyModalMsgInput) el.replyModalMsgInput.value = rr.message || '';
    el.replyComposeModal.classList.remove('is-hidden');
    setTimeout(() => {
      if (el.replyModalMsgInput && !rr.message) el.replyModalMsgInput.focus();
      else if (el.replyModalSenderInput) el.replyModalSenderInput.focus();
    }, 80);
  }

  function closeReplyComposeModal() {
    if (!el.replyComposeModal) return;
    el.replyComposeModal.classList.add('is-hidden');
    ensureBookHeirloomFields(state.book);
    const rr = state.book.readerReply;
    document.querySelectorAll('[data-reply-input="sender"]').forEach((inp) => {
      inp.value = rr.senderName || '';
    });
    document.querySelectorAll('[data-reply-input="message"]').forEach((ta) => {
      ta.value = rr.message || '';
    });
  }

  async function copyReaderReplyPayload({ senderName, message }) {
    const text = String(message || '').trim();
    if (!text) {
      showToast('Belum ada pesan untuk disalin.');
      return;
    }
    const from = String(senderName || '').trim();
    const code = encodeReplyPayload({
      senderName: from,
      message: text,
      date: todayIsoLocal(),
    });
    const envelopeUrl = `${buildPublicBookBaseUrl()}?balasan=${code}`;
    const payload = `Surat Balasan untuk Diary 2026:\n\n“${text}”${
      from ? `\n— ${from}` : ''
    }\n\nBuka sebagai amplop surat di dalam bukumu:\n${envelopeUrl}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(payload);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = payload;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.left = '-9999px';
        tmp.style.top = '0';
        tmp.style.fontSize = '16px';
        document.body.appendChild(tmp);
        tmp.focus();
        tmp.select();
        try {
          tmp.setSelectionRange(0, payload.length);
        } catch {}
        document.execCommand('copy');
        tmp.remove();
      }
      showToast('Pesan + tautan amplop surat disalin ke clipboard.');
    } catch {
      showToast('Gagal menyalin otomatis. Kamu bisa menyalin teksnya langsung.');
    }
  }

  function bindReaderReplyEvents(container) {
    if (!container) return;
    const card =
      container.matches && container.matches('.reply-card')
        ? container
        : container.querySelector('.reply-card');
    if (!card) return;
    ensureBookHeirloomFields(state.book);
    const rr = state.book.readerReply;

    card.querySelectorAll('button, a, input, textarea').forEach((ctrl) => {
      ctrl.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    });

    card.querySelectorAll('input, textarea').forEach((ctrl) => {
      ctrl.addEventListener('focus', () => {
        setTimeout(() => {
          try {
            ctrl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          } catch {}
        }, 260);
      });
    });

    const fsBtn = card.querySelector('[data-reply-action="fullscreen"]');
    if (fsBtn) {
      fsBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openReplyComposeModal();
      });
    }

    card.querySelectorAll('[data-open-reply-idx]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-open-reply-idx'), 10) || 0;
        openReplyNotificationModal(idx, { isNewArrival: false });
      });
    });

    const senderInput = card.querySelector('[data-reply-input="sender"]');
    const msgInput = card.querySelector('[data-reply-input="message"]');

    if (senderInput) {
      senderInput.value = rr.senderName || '';
      senderInput.addEventListener('input', (ev) => {
        rr.senderName = ev.target.value;
        rr.updatedAt = todayIsoLocal();
        saveLocalBook();
      });
    }

    if (msgInput) {
      msgInput.value = rr.message || '';
      msgInput.addEventListener('input', (ev) => {
        rr.message = ev.target.value;
        rr.updatedAt = todayIsoLocal();
        saveLocalBook();
      });
    }

    const waBtn = card.querySelector('[data-reply-action="whatsapp"]');
    if (waBtn) {
      waBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const text = (msgInput ? msgInput.value : rr.message || '').trim();
        const from = (senderInput ? senderInput.value : rr.senderName || '').trim();
        sendReaderReplyViaWhatsApp({ senderName: from, message: text, focusEl: msgInput });
      });
    }

    const pngBtn = card.querySelector('[data-reply-action="png"]');
    if (pngBtn) {
      pngBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const text = (msgInput ? msgInput.value : rr.message || '').trim();
        if (!text) {
          showToast('Tuliskan dulu sepatah kata sebelum menyimpan kartu pos.');
          if (msgInput) msgInput.focus();
          return;
        }
        const from = (senderInput ? senderInput.value : rr.senderName || '').trim();
        exportHeirloomCardPng({
          kicker: 'KARTU POS BALASAN · DIARY 2026',
          title: 'Untuk Riski',
          body: text,
          footer: from
            ? `— ${from} · ${formatIndonesianDate(todayIsoLocal())}`
            : `— Pembaca Khusus · ${formatIndonesianDate(todayIsoLocal())}`,
          filename: 'kartu-balasan-diary-2026.png',
          variant: 'postcard',
        });
      });
    }

    const copyBtn = card.querySelector('[data-reply-action="copy"]');
    if (copyBtn) {
      copyBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const text = (msgInput ? msgInput.value : rr.message || '').trim();
        const from = (senderInput ? senderInput.value : rr.senderName || '').trim();
        copyReaderReplyPayload({ senderName: from, message: text });
      });
    }
  }

  function computeCapsuleDaysLeft(unlockIso) {
    const todayStr = todayIsoLocal();
    const targetStr = /^\d{4}-\d{2}-\d{2}$/.test(unlockIso || '')
      ? unlockIso
      : '2026-12-31';
    const [ty, tm, td] = todayStr.split('-').map(Number);
    const [uy, um, ud] = targetStr.split('-').map(Number);
    const todayUtc = Date.UTC(ty, tm - 1, td);
    const targetUtc = Date.UTC(uy, um - 1, ud);
    return Math.ceil((targetUtc - todayUtc) / 86400000);
  }

  function buildTimeCapsulePage() {
    ensureBookHeirloomFields(state.book);
    const tc = state.book.timeCapsule;
    const daysLeft = computeCapsuleDaysLeft(tc.unlockDate);
    const isLocked = Boolean(tc.isSealed && daysLeft > 0);
    const isUnlocked = Boolean(tc.isSealed && daysLeft <= 0);

    const wrap = document.createElement('div');
    wrap.className = 'time-capsule-card';

    const kicker = document.createElement('p');
    kicker.className = 'capsule-kicker';
    kicker.textContent = 'Kapsul Waktu Penutup Tahun';

    const title = document.createElement('h2');
    title.className = 'capsule-title';
    title.textContent = tc.title || 'Surat untuk Aku di 31 Desember 2026';

    const countdown = document.createElement('div');
    countdown.className = `capsule-countdown ${
      isUnlocked ? 'is-unlocked' : isLocked ? 'is-locked' : 'is-draft'
    }`;
    if (isUnlocked) {
      countdown.textContent = `Terbuka sejak ${formatIndonesianDate(tc.unlockDate)}`;
    } else if (daysLeft === 0) {
      countdown.textContent = 'Hari Pembukaan Kapsul Waktu · Saatnya Membaca';
    } else if (daysLeft > 0) {
      countdown.textContent = `${daysLeft} hari menuju ${formatIndonesianDate(tc.unlockDate)}`;
    } else {
      countdown.textContent = `Tanggal buka: ${formatIndonesianDate(tc.unlockDate)}`;
    }

    wrap.appendChild(kicker);
    wrap.appendChild(title);
    wrap.appendChild(countdown);

    if (isLocked) {
      const sealBox = document.createElement('div');
      sealBox.className = 'capsule-sealed-box';

      const wax = document.createElement('div');
      wax.className = 'capsule-wax-crest';
      wax.textContent = '31 DES';

      const sealMsg = document.createElement('p');
      sealMsg.className = 'capsule-sealed-note';
      sealMsg.textContent = `Pesan ini telah disegel rapat pada ${formatIndonesianDate(
        tc.sealedAt || todayIsoLocal()
      )}. Biarkan waktu mengantarkannya tepat pada waktunya.`;

      const blurredPreview = document.createElement('p');
      blurredPreview.className = 'capsule-blurred-preview';
      blurredPreview.setAttribute('aria-hidden', 'true');
      blurredPreview.textContent = 'Surat harapan tersimpan rapi di balik segel lilin malam ini...';

      sealBox.appendChild(wax);
      sealBox.appendChild(sealMsg);
      sealBox.appendChild(blurredPreview);

      if (!state.giftMode) {
        const unsealBtn = document.createElement('button');
        unsealBtn.type = 'button';
        unsealBtn.className = 'btn-secondary capsule-unseal-btn';
        unsealBtn.setAttribute('data-capsule-action', 'unseal');
        unsealBtn.textContent = 'Buka Segel Penulis';
        sealBox.appendChild(unsealBtn);
      }

      wrap.appendChild(sealBox);
    } else if (isUnlocked) {
      const letter = document.createElement('blockquote');
      letter.className = 'capsule-revealed-letter';
      letter.textContent = tc.message || 'Selamat merayakan akhir tahun 2026 dengan hati yang lapang.';

      const footMeta = document.createElement('p');
      footMeta.className = 'capsule-sealed-meta';
      footMeta.textContent = `Disegel ${formatIndonesianDate(
        tc.sealedAt || todayIsoLocal()
      )} · Dibuka ${formatIndonesianDate(tc.unlockDate)}`;

      wrap.appendChild(letter);
      wrap.appendChild(footMeta);

      if (!state.giftMode) {
        const editAgainBtn = document.createElement('button');
        editAgainBtn.type = 'button';
        editAgainBtn.className = 'btn-secondary capsule-unseal-btn';
        editAgainBtn.setAttribute('data-capsule-action', 'unseal');
        editAgainBtn.textContent = 'Tulis Ulang Kapsul Baru';
        wrap.appendChild(editAgainBtn);
      }
    } else if (state.giftMode) {
      const giftNote = document.createElement('div');
      giftNote.className = 'capsule-sealed-box';
      giftNote.innerHTML =
        '<div class="capsule-wax-crest">2026</div><p class="capsule-sealed-note">Halaman penutup ini menyimpan doa baik untuk langkah setelah Desember — semoga yang baik-baik selalu menemukan jalannya kepadamu.</p>';
      wrap.appendChild(giftNote);
    } else {
      const formBox = document.createElement('div');
      formBox.className = 'capsule-compose-box';

      const lbl = document.createElement('label');
      lbl.className = 'capsule-compose-label';
      lbl.textContent = 'Tulis harapan & pesan rahasiamu untuk akhir tahun:';

      const ta = document.createElement('textarea');
      ta.className = 'capsule-textarea';
      ta.rows = 5;
      ta.maxLength = 900;
      ta.placeholder = 'Tulis doa terbaikmu untuk diri sendiri di malam 31 Desember...';
      ta.textContent = tc.message || '';
      ta.setAttribute('data-capsule-input', 'message');

      const controls = document.createElement('div');
      controls.className = 'capsule-controls';

      const dateInput = document.createElement('input');
      dateInput.type = 'date';
      dateInput.className = 'capsule-date-input';
      dateInput.value = tc.unlockDate || '2026-12-31';
      dateInput.setAttribute('aria-label', 'Tanggal pembukaan kapsul');
      dateInput.setAttribute('data-capsule-input', 'date');

      const sealBtn = document.createElement('button');
      sealBtn.type = 'button';
      sealBtn.className = 'btn-action capsule-seal-btn';
      sealBtn.setAttribute('data-capsule-action', 'seal');
      sealBtn.textContent = 'Segel dengan Lilin';

      controls.appendChild(dateInput);
      controls.appendChild(sealBtn);
      formBox.appendChild(lbl);
      formBox.appendChild(ta);
      formBox.appendChild(controls);
      wrap.appendChild(formBox);
    }

    return {
      kind: 'time-capsule',
      headChapter: 'Kapsul Waktu',
      headDate: '31 Des 2026',
      entryId: null,
      isEntryStart: false,
      nodes: [wrap],
    };
  }

  function bindTimeCapsuleEvents(container) {
    if (!container) return;
    const card =
      container.matches && container.matches('.time-capsule-card')
        ? container
        : container.querySelector('.time-capsule-card');
    if (!card) return;
    ensureBookHeirloomFields(state.book);
    const tc = state.book.timeCapsule;

    card.querySelectorAll('button, input, textarea').forEach((ctrl) => {
      ctrl.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    });
    card.querySelectorAll('input, textarea').forEach((ctrl) => {
      ctrl.addEventListener('focus', () => {
        setTimeout(() => {
          try {
            ctrl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          } catch {}
        }, 260);
      });
    });

    const msgInput = card.querySelector('[data-capsule-input="message"]');
    if (msgInput) {
      msgInput.value = tc.message || '';
      msgInput.addEventListener('input', (ev) => {
        tc.message = ev.target.value;
        saveLocalBook();
      });
    }

    const dateInput = card.querySelector('[data-capsule-input="date"]');
    if (dateInput) {
      dateInput.value = tc.unlockDate || '2026-12-31';
      dateInput.addEventListener('change', (ev) => {
        tc.unlockDate = ev.target.value || '2026-12-31';
        persistBook();
        paginateAndRender({ preserveKind: 'time-capsule' });
      });
    }

    const sealBtn = card.querySelector('[data-capsule-action="seal"]');
    if (sealBtn) {
      sealBtn.addEventListener('click', async () => {
        const text = (msgInput ? msgInput.value : tc.message || '').trim();
        if (!text) {
          showToast('Tulis dulu sepatah doa atau pesan sebelum menyegel kapsul.');
          return;
        }
        tc.message = text;
        tc.unlockDate = (dateInput && dateInput.value) || tc.unlockDate || '2026-12-31';
        tc.sealedAt = todayIsoLocal();
        tc.isSealed = true;
        await persistBook();
        paginateAndRender({ preserveKind: 'time-capsule' });
        showToast('Kapsul waktu disegel hingga ' + formatIndonesianDate(tc.unlockDate) + '.');
      });
    }

    const unsealBtn = card.querySelector('[data-capsule-action="unseal"]');
    if (unsealBtn) {
      let armed = false;
      unsealBtn.addEventListener('click', async () => {
        if (!armed) {
          armed = true;
          unsealBtn.textContent = 'Klik sekali lagi untuk membuka segel';
          return;
        }
        tc.isSealed = false;
        await persistBook();
        paginateAndRender({ preserveKind: 'time-capsule' });
        showToast('Segel kapsul waktu dibuka untuk disunting.');
      });
    }
  }

  function jumpToSpecialPage(kind) {
    if (!state.pages.length) paginateBook();
    const idx = state.pages.findIndex((p) => p.kind === kind);
    if (idx === -1) return;
    const targetIdx = isDesktopSpread() && idx % 2 === 1 ? idx - 1 : idx;
    if (!state.isOpen) openBook(targetIdx);
    else goToPageAnimated(targetIdx);
  }

  function buildBlankInvitationPage() {
    const wrap = document.createElement('div');
    wrap.className = 'blank-endpaper';

    const quote = document.createElement('p');
    quote.className = 'blank-endpaper__quote';
    quote.textContent =
      'Halaman ini masih kosong, menunggu ceritamu berikutnya...';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-action btn-action--primary';
    btn.textContent = 'Tulis di Halaman Ini';

    wrap.appendChild(quote);
    wrap.appendChild(btn);

    return {
      kind: 'blank',
      headChapter: 'Halaman Baru',
      headDate: formatIndonesianDate(todayIsoLocal()),
      entryId: null,
      isEntryStart: false,
      nodes: [wrap],
    };
  }

  /* ------------------------------------------------------------------------
     Render Open Book & Curved Finger-Drag Fold-Line Geometry Engine
     ------------------------------------------------------------------------ */

  function renderCoverResumeButton() {
    if (!el.btnResumeReading || !el.resumeReadingLabel) return;
    const valid =
      state.lastReadPageIndex > 0 &&
      state.pages.length > 0 &&
      state.lastReadPageIndex < state.pages.length;
    el.btnResumeReading.classList.toggle('is-hidden', !valid);
    if (valid) {
      const label = state.lastReadLabel || `Hal. ${state.lastReadPageIndex + 1}`;
      el.resumeReadingLabel.textContent = `Lanjutkan: ${label}`;
    }
  }

  function recordLastReadBookmark() {
    if (!state.isOpen || !state.pages.length) return;
    const idx = state.currentPageIndex;
    const pg = state.pages[idx];
    if (!pg) return;
    if (idx > 0) {
      state.lastReadPageIndex = idx;
      const chap = pg.headChapter || 'Diary';
      state.lastReadLabel = `Hal. ${idx + 1} · ${chap}`;
      clearTimeout(state.bookmarkSaveTimer);
      state.bookmarkSaveTimer = setTimeout(() => {
        savePreferences();
      }, 350);
    }
    renderCoverResumeButton();
  }

  function renderCoverStats() {
    const totalWords = state.book.entries.reduce(
      (sum, e) => sum + countWords(e.content),
      0
    );
    el.coverSubtitle.textContent = state.book.subtitle || '';
    el.coverStats.textContent = `${state.book.entries.length} bab · ${formatNumberId(
      totalWords
    )} kata`;
    renderCoverResumeButton();
  }

  function renderRibbonTabs() {
    const curLeft = state.pages[state.currentPageIndex];
    const curRight = isDesktopSpread() ? state.pages[state.currentPageIndex + 1] : null;
    const isKindVisible = (kind) =>
      (curLeft && curLeft.kind === kind) || (curRight && curRight.kind === kind);
    const activeEntryId = getActiveEntryId();

    const ribbonKey = [
      state.book.entries.map((e) => `${e.id}:${e.chapterTag || ''}`).join('|'),
      activeEntryId || '',
      curLeft ? curLeft.kind || '' : '',
      curRight ? curRight.kind || '' : '',
    ].join('::');

    if (ribbonKey === state.lastRibbonKey && el.ribbonTabs.childElementCount > 0) {
      return;
    }
    state.lastRibbonKey = ribbonKey;
    el.ribbonTabs.innerHTML = '';

    const addSpecialTab = (label, kind, onClick, extraClass = '') => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ribbon-tab${extraClass ? ` ${extraClass}` : ''}`;
      if (kind && isKindVisible(kind)) btn.classList.add('is-active');
      btn.textContent = label;
      btn.addEventListener('click', onClick);
      el.ribbonTabs.appendChild(btn);
      return btn;
    };

    addSpecialTab('Daftar Isi', 'toc', () => {
      if (!state.isOpen) openBook(0);
      else goToPageAnimated(0);
    });
    addSpecialTab('Jejak 2026', 'timeline', () => jumpToSpecialPage('timeline'));
    addSpecialTab('Ritme', 'mood-arc', () => jumpToSpecialPage('mood-arc'));
    addSpecialTab('Album Sketsa', 'gallery', () => jumpToSpecialPage('gallery'));

    for (const entry of state.book.entries) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ribbon-tab';
      if (entry.id === activeEntryId) {
        btn.classList.add('is-active');
      }
      btn.textContent = entry.chapterTag || entry.title.slice(0, 14);
      btn.title = entry.title;
      btn.addEventListener('click', () => jumpToEntry(entry.id));
      el.ribbonTabs.appendChild(btn);
    }

    addSpecialTab('Puisi Penutup', 'poem', () => jumpToSpecialPage('poem'), 'ribbon-tab--poem');
    addSpecialTab('Kapsul 31 Des', 'time-capsule', () => jumpToSpecialPage('time-capsule'), 'ribbon-tab--capsule');
    addSpecialTab('Kartu Balasan', 'reader-reply', () => jumpToSpecialPage('reader-reply'), 'ribbon-tab--capsule');
    addSpecialTab('Quotes Riski', 'author-quotes', () => jumpToSpecialPage('author-quotes'), 'ribbon-tab--quotes');
  }

  function getSpreadEntryIdAt(pageIdx) {
    if (!state.pages.length || pageIdx < 0 || pageIdx >= state.pages.length) {
      return null;
    }
    const leftPage = state.pages[pageIdx];
    const rightPage = isDesktopSpread() ? state.pages[pageIdx + 1] || null : null;
    if (leftPage && leftPage.isEntryStart && leftPage.entryId) return leftPage.entryId;
    if (rightPage && rightPage.isEntryStart && rightPage.entryId) return rightPage.entryId;
    return (leftPage && leftPage.entryId) || (rightPage && rightPage.entryId) || null;
  }

  function getActiveEntryId() {
    return getSpreadEntryIdAt(state.currentPageIndex);
  }

  function renderPageSlot(
    pageObj,
    pageNumber,
    headChapEl,
    headDateEl,
    bodyEl,
    footNumEl,
    footActEl
  ) {
    bodyEl.innerHTML = '';
    footActEl.innerHTML = '';
    const isFormPage = Boolean(
      pageObj && (pageObj.kind === 'reader-reply' || pageObj.kind === 'time-capsule')
    );
    bodyEl.classList.toggle('is-form-page', isFormPage);
    if (bodyEl.parentElement) {
      bodyEl.parentElement.classList.toggle('is-form-page', isFormPage);
    }

    if (!pageObj) {
      headChapEl.textContent = '';
      headDateEl.textContent = '';
      footNumEl.textContent = '';
      return;
    }

    headChapEl.textContent = pageObj.headChapter || '';
    headDateEl.textContent = pageObj.headDate || '';
    footNumEl.textContent = `Hal. ${pageNumber}`;

    for (const node of pageObj.nodes) {
      bodyEl.appendChild(node.cloneNode(true));
    }

    // Bind interactive controls AFTER appending to bodyEl so root nodes (TOC rows,
    // sketches, reply-card, time-capsule-card, blank-endpaper) are ALWAYS matched!
    bodyEl.querySelectorAll('[data-jump-entry]').forEach((btn) => {
      btn.addEventListener('pointerdown', (ev) => ev.stopPropagation());
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        jumpToEntry(btn.getAttribute('data-jump-entry'));
      });
      btn.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          ev.stopPropagation();
          jumpToEntry(btn.getAttribute('data-jump-entry'));
        }
      });
    });

    const blankWriteBtn = bodyEl.querySelector('.blank-endpaper .btn-action');
    if (blankWriteBtn) {
      blankWriteBtn.addEventListener('pointerdown', (ev) => ev.stopPropagation());
      blankWriteBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openEditorModal(null);
      });
    }

    bodyEl.querySelectorAll('[data-lightbox-src]').forEach((cardBtn) => {
      cardBtn.addEventListener('pointerdown', (ev) => ev.stopPropagation());
      cardBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openPhotoLightbox(
          cardBtn.getAttribute('data-lightbox-src'),
          cardBtn.getAttribute('data-lightbox-caption') || '',
          cardBtn.getAttribute('data-lightbox-style') || 'warm',
          cardBtn.getAttribute('data-lightbox-entry') || ''
        );
      });
    });

    bodyEl.querySelectorAll('[data-export-card]').forEach((expBtn) => {
      expBtn.addEventListener('pointerdown', (ev) => ev.stopPropagation());
      expBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        handleCardExportTrigger(expBtn);
      });
    });

    bodyEl.querySelectorAll('[data-launch-recap]').forEach((recapBtn) => {
      recapBtn.addEventListener('pointerdown', (ev) => ev.stopPropagation());
      recapBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        closeToCover(true, { launchRecap: true });
      });
    });

    bindTimeCapsuleEvents(bodyEl);
    bindReaderReplyEvents(bodyEl);

    if (pageObj.entryId && !state.giftMode) {
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'page-edit-link';
      editBtn.innerHTML =
        '<svg class="icon" style="width:13px;height:13px" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg><span>Sunting</span>';
      editBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        openEditorModal(pageObj.entryId);
      });
      footActEl.appendChild(editBtn);
    }
  }

  function buildLeafSnapshot(pageObj, pageNumber) {
    const frag = document.createDocumentFragment();

    const head = document.createElement('header');
    head.className = 'page-running-head';
    const chapSpan = document.createElement('span');
    chapSpan.className = 'running-chapter';
    chapSpan.textContent = pageObj ? pageObj.headChapter || '' : '';
    const dateSpan = document.createElement('span');
    dateSpan.className = 'running-date';
    dateSpan.textContent = pageObj ? pageObj.headDate || '' : '';
    head.appendChild(chapSpan);
    head.appendChild(dateSpan);

    const body = document.createElement('div');
    body.className = 'page-body';
    if (pageObj && pageObj.nodes) {
      for (const n of pageObj.nodes) {
        const cloned = n.cloneNode(true);
        cloned.querySelectorAll('img').forEach((img) => {
          img.decoding = 'async';
        });
        body.appendChild(cloned);
      }
    }

    const foot = document.createElement('footer');
    foot.className = 'page-running-foot';
    const numSpan = document.createElement('span');
    numSpan.className = 'page-number';
    numSpan.textContent = pageObj ? `Hal. ${pageNumber}` : '';
    foot.appendChild(numSpan);

    frag.appendChild(head);
    frag.appendChild(body);
    frag.appendChild(foot);
    return frag;
  }

  function renderSpread() {
    if (!state.pages.length) return;

    const desktop = isDesktopSpread();
    if (desktop && state.currentPageIndex % 2 === 1) {
      state.currentPageIndex -= 1;
    }
    state.currentPageIndex = Math.max(
      0,
      Math.min(state.currentPageIndex, state.pages.length - 1)
    );

    const leftIdx = state.currentPageIndex;
    const leftPage = state.pages[leftIdx] || null;
    const rightPage = desktop ? state.pages[leftIdx + 1] || null : null;

    renderPageSlot(
      leftPage,
      leftIdx + 1,
      el.leftHeadChapter,
      el.leftHeadDate,
      el.leftBody,
      el.leftFootNum,
      el.leftFootActions
    );

    if (desktop) {
      renderPageSlot(
        rightPage,
        leftIdx + 2,
        el.rightHeadChapter,
        el.rightHeadDate,
        el.rightBody,
        el.rightFootNum,
        el.rightFootActions
      );
    }

    const total = state.pages.length;
    if (desktop && rightPage) {
      el.pageIndicator.textContent = `Halaman ${leftIdx + 1}–${leftIdx + 2} dari ${total}`;
    } else {
      el.pageIndicator.textContent = `Halaman ${leftIdx + 1} dari ${total}`;
    }

    const canPrev = leftIdx > 0;
    const step = desktop ? 2 : 1;
    const canNext = leftIdx + step < total;

    if (
      state.isOpen &&
      total > 0 &&
      (leftPage?.kind === 'author-quotes' ||
        rightPage?.kind === 'author-quotes' ||
        leftIdx + step >= total)
    ) {
      state.hasReachedBookEnd = true;
    }

    el.btnPrevPage.disabled = !canPrev;
    el.btnNextPage.disabled = !canNext;

    if (desktop) {
      el.pageLeft.classList.toggle('is-clickable', canPrev);
      el.pageRight.classList.toggle('is-clickable', canNext);
    } else {
      el.pageLeft.classList.toggle('is-clickable', canPrev || canNext);
      el.pageRight.classList.remove('is-clickable');
    }

    renderRibbonTabs();
    syncMusicWithActiveChapter();
    syncAtmosphereWithSpread();
    syncDeskMoodBackdrop();
    recordLastReadBookmark();
  }

  /* ------------------------------------------------------------------------
     Sutherland-Hodgman Half-Plane Polygon Clipper & Fold Math
     ------------------------------------------------------------------------ */

  function clipRectHalfPlane(W, H, mx, my, nx, ny, keepPositive) {
    const sign = keepPositive ? 1 : -1;
    const pts = [
      { x: 0, y: 0 },
      { x: W, y: 0 },
      { x: W, y: H },
      { x: 0, y: H },
    ];

    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const curr = pts[i];
      const next = pts[(i + 1) % pts.length];
      const dc = sign * ((curr.x - mx) * nx + (curr.y - my) * ny);
      const dn = sign * ((next.x - mx) * nx + (next.y - my) * ny);
      const currIn = dc >= -1e-4;
      const nextIn = dn >= -1e-4;

      if (currIn && nextIn) {
        out.push(next);
      } else if (currIn && !nextIn) {
        const t = dc / (dc - dn);
        out.push({
          x: curr.x + t * (next.x - curr.x),
          y: curr.y + t * (next.y - curr.y),
        });
      } else if (!currIn && nextIn) {
        const t = dc / (dc - dn);
        out.push({
          x: curr.x + t * (next.x - curr.x),
          y: curr.y + t * (next.y - curr.y),
        });
        out.push(next);
      }
    }

    if (out.length < 3) {
      return 'polygon(0px 0px, 0px 0px, 0px 0px)';
    }
    return `polygon(${out
      .map((p) => `${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`)
      .join(', ')})`;
  }

  function computeGradientSpan(W, H, mx, my, nx, ny) {
    const len = Math.hypot(nx, ny) || 1;
    const ux = nx / len;
    const uy = ny / len;
    const corners = [
      0,
      W * ux,
      H * uy,
      W * ux + H * uy,
    ];
    const tMin = Math.min(...corners);
    const tMax = Math.max(...corners);
    const span = Math.max(1, tMax - tMin);
    const mProj = mx * ux + my * uy;
    const creasePct = ((mProj - tMin) / span) * 100;
    const angleDeg = (Math.atan2(uy, ux) * 180) / Math.PI + 90;
    return { creasePct, angleDeg, span };
  }

  function clampCurlPoint(direction, W, H, cy, rawPx, rawPy) {
    let px = rawPx;
    let py = rawPy;
    const oppositeY = H - cy;
    const maxDiag = Math.hypot(W, H);

    if (direction === 'next') {
      // Spine lies along x = 0
      const d1 = Math.hypot(px, py - cy);
      if (d1 > W) {
        const scale = W / d1;
        px *= scale;
        py = cy + (py - cy) * scale;
      }
      const d2 = Math.hypot(px, py - oppositeY);
      if (d2 > maxDiag) {
        const scale = maxDiag / d2;
        px *= scale;
        py = oppositeY + (py - oppositeY) * scale;
      }
      px = Math.max(-W, Math.min(W - 0.5, px));
    } else {
      // Spine lies along x = W on left page
      const d1 = Math.hypot(px - W, py - cy);
      if (d1 > W) {
        const scale = W / d1;
        px = W + (px - W) * scale;
        py = cy + (py - cy) * scale;
      }
      const d2 = Math.hypot(px - W, py - oppositeY);
      if (d2 > maxDiag) {
        const scale = maxDiag / d2;
        px = W + (px - W) * scale;
        py = oppositeY + (py - oppositeY) * scale;
      }
      px = Math.min(2 * W, Math.max(0.5, px));
    }
    return { px, py };
  }

  function clearFlipAnimation() {
    if (state.animRafId) {
      cancelAnimationFrame(state.animRafId);
      state.animRafId = null;
    }
    el.curlStage.classList.add('is-hidden');
    el.curlStage.classList.remove('is-mobile-slide');
    el.bookSpread.classList.remove('is-dragging', 'is-flipping');
    el.pageLeft.style.clipPath = '';
    el.pageLeft.style.webkitClipPath = '';
    el.pageRight.style.clipPath = '';
    el.pageRight.style.webkitClipPath = '';
    el.curlUnderPage.style.clipPath = '';
    el.curlUnderPage.style.webkitClipPath = '';
    el.curlFlap.style.clipPath = '';
    el.curlFlap.style.webkitClipPath = '';
    el.curlFlap.style.transform = '';
    el.curlFlap.style.transformOrigin = '';
    el.curlUnderShadow.style.background = '';
    el.curlUnderShadow.style.opacity = '';
    el.curlFlapCylinder.style.background = '';
    el.curlUnderContent.innerHTML = '';
    el.curlFlapContent.innerHTML = '';
    state.isFlipping = false;
    state.pendingFlipTarget = null;
  }

  function beginCurlSession(targetIdx, direction, cy) {
    const desktop = isDesktopSpread();
    const spreadW = el.bookSpread.clientWidth;
    const H = el.bookSpread.clientHeight;
    const W = desktop ? spreadW / 2 : spreadW;

    const outLeftIdx = state.currentPageIndex;
    const destLeftIdx = targetIdx;
    const destRightIdx = targetIdx + 1;

    el.curlUnderContent.innerHTML = '';
    el.curlFlapContent.innerHTML = '';
    el.curlUnderShadow.style.background = '';
    el.curlUnderShadow.style.opacity = '';
    el.curlFlapCylinder.style.background = '';
    el.curlUnderPage.style.clipPath = '';
    el.curlFlap.style.clipPath = '';

    if (desktop) {
      el.curlStage.classList.remove('is-mobile-slide');
      if (direction === 'next') {
        el.curlUnderPage.style.left = '50%';
        el.curlUnderPage.style.width = '50%';
        el.curlUnderPage.style.borderRadius = '0 6px 6px 0';
        el.curlUnderContent.style.paddingLeft = '34px';
        el.curlUnderContent.style.paddingRight = '36px';
        el.curlUnderContent.appendChild(
          buildLeafSnapshot(state.pages[destRightIdx] || null, destRightIdx + 1)
        );

        el.curlFlap.style.left = '50%';
        el.curlFlap.style.width = '50%';
        el.curlFlap.style.borderRadius = '6px 0 0 6px';
        el.curlFlapContent.style.paddingLeft = '36px';
        el.curlFlapContent.style.paddingRight = '34px';
        el.curlFlapContent.appendChild(
          buildLeafSnapshot(state.pages[destLeftIdx] || null, destLeftIdx + 1)
        );
      } else {
        el.curlUnderPage.style.left = '0';
        el.curlUnderPage.style.width = '50%';
        el.curlUnderPage.style.borderRadius = '6px 0 0 6px';
        el.curlUnderContent.style.paddingLeft = '36px';
        el.curlUnderContent.style.paddingRight = '34px';
        el.curlUnderContent.appendChild(
          buildLeafSnapshot(state.pages[destLeftIdx] || null, destLeftIdx + 1)
        );

        el.curlFlap.style.left = '0';
        el.curlFlap.style.width = '50%';
        el.curlFlap.style.borderRadius = '0 6px 6px 0';
        el.curlFlapContent.style.paddingLeft = '34px';
        el.curlFlapContent.style.paddingRight = '36px';
        el.curlFlapContent.appendChild(
          buildLeafSnapshot(state.pages[destRightIdx] || null, destRightIdx + 1)
        );
      }
    } else {
      // Mobile single-page: pure GPU-composited sheet glide (zero clip-path repaints!)
      el.curlStage.classList.add('is-mobile-slide');
      el.curlUnderPage.style.left = '0';
      el.curlUnderPage.style.width = '100%';
      el.curlUnderPage.style.borderRadius = '6px';
      el.curlUnderContent.style.paddingLeft = '22px';
      el.curlUnderContent.style.paddingRight = '22px';

      el.curlFlap.style.left = '0';
      el.curlFlap.style.width = '100%';
      el.curlFlap.style.borderRadius = '6px';
      el.curlFlap.style.transformOrigin = '0 0';
      el.curlFlapContent.style.paddingLeft = '22px';
      el.curlFlapContent.style.paddingRight = '22px';

      if (direction === 'next') {
        el.curlUnderContent.appendChild(
          buildLeafSnapshot(state.pages[targetIdx] || null, targetIdx + 1)
        );
        el.curlFlapContent.appendChild(
          buildLeafSnapshot(state.pages[outLeftIdx] || null, outLeftIdx + 1)
        );
      } else {
        el.curlUnderContent.appendChild(
          buildLeafSnapshot(state.pages[outLeftIdx] || null, outLeftIdx + 1)
        );
        el.curlFlapContent.appendChild(
          buildLeafSnapshot(state.pages[targetIdx] || null, targetIdx + 1)
        );
      }
    }

    el.bookSpread.classList.add('is-flipping');
    el.curlStage.classList.remove('is-hidden');
    return { desktop, W, H, cy, direction, targetIdx };
  }

  function updateCurlFrame(session, rawPx, rawPy) {
    const { desktop, W, H, cy, direction } = session;

    // Mobile GPU-composited sheet slide (only transform + opacity -> 60-120fps)
    if (!desktop) {
      let progress;
      let shiftX;
      if (direction === 'next') {
        const clampedPx = Math.max(-W, Math.min(W, rawPx));
        progress = Math.max(0, Math.min(1, (W - clampedPx) / (2 * W)));
        shiftX = -progress * W;
        el.curlUnderShadow.style.opacity = (1 - progress).toFixed(3);
      } else {
        const clampedPx = Math.max(0, Math.min(2 * W, rawPx));
        progress = Math.max(0, Math.min(1, clampedPx / (2 * W)));
        shiftX = -(1 - progress) * W;
        el.curlUnderShadow.style.opacity = (progress * 0.85).toFixed(3);
      }
      el.curlFlap.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
      return { px: rawPx, py: cy, progress };
    }

    const { px, py } = clampCurlPoint(direction, W, H, cy, rawPx, rawPy);

    const activeFlatEl = direction === 'next' ? el.pageRight : el.pageLeft;
    const isLamp = state.theme === 'lamp';

    let c0x, mx, my, nx, ny, progress, flapOriginX, tx, ty, theta;

    if (direction === 'next') {
      c0x = W;
      mx = (c0x + px) / 2;
      my = (cy + py) / 2;
      nx = c0x - px;
      ny = cy - py;
      progress = Math.max(0, Math.min(1, (W - px) / (2 * W)));
      flapOriginX = 0;
      tx = px;
      ty = py - cy;
      theta = Math.atan2(ny, nx) * 2;
    } else {
      c0x = 0;
      mx = (c0x + px) / 2;
      my = (cy + py) / 2;
      nx = c0x - px;
      ny = cy - py;
      progress = Math.max(0, Math.min(1, px / (2 * W)));
      flapOriginX = W;
      tx = px - W;
      ty = py - cy;
      const phi = Math.atan2(ny, nx);
      theta = 2 * (phi - Math.PI);
    }

    // 1. Clip active flat page (unpeeled side s <= 0)
    activeFlatEl.style.clipPath = clipRectHalfPlane(W, H, mx, my, nx, ny, false);

    // 2. Clip revealed under-page (peeled side s >= 0) + crisp fold shadow
    el.curlUnderPage.style.clipPath = clipRectHalfPlane(W, H, mx, my, nx, ny, true);

    const shadeStrength = Math.sin(Math.PI * Math.min(1, progress * 0.96 + 0.02));
    const underGrad = computeGradientSpan(W, H, mx, my, nx, ny);
    const underOpacity = (isLamp ? 0.56 : 0.36) * shadeStrength;
    const underEdgeEnd = Math.min(100, underGrad.creasePct + 13);
    const underStart = Math.max(0, underGrad.creasePct - 0.5);
    el.curlUnderShadow.style.background = `linear-gradient(${underGrad.angleDeg.toFixed(
      1
    )}deg, transparent ${underStart.toFixed(1)}%, rgba(18, 11, 6, ${underOpacity.toFixed(
      2
    )}) ${underGrad.creasePct.toFixed(1)}%, transparent ${underEdgeEnd.toFixed(1)}%)`;

    // 3. Transform & clip backside flap in local coordinates
    const flapMx = W - mx;
    const flapMy = my;
    const flapNx = -nx;
    const flapNy = ny;

    el.curlFlap.style.transformOrigin = `${flapOriginX}px ${cy}px`;
    el.curlFlap.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(
      1
    )}px, 0) rotate(${theta.toFixed(4)}rad)`;
    el.curlFlap.style.clipPath = clipRectHalfPlane(W, H, flapMx, flapMy, flapNx, flapNy, true);

    // 4. Lightweight cylindrical roll highlight + crease edge
    const flapGrad = computeGradientSpan(W, H, flapMx, flapMy, flapNx, flapNy);
    const hiAlpha = (isLamp ? 0.14 : 0.44) * shadeStrength;
    const foldDark = (isLamp ? 0.42 : 0.24) * shadeStrength;
    const cPct = flapGrad.creasePct;
    const p1 = Math.min(100, cPct + 2.2);
    const p2 = Math.min(100, cPct + 8.5);
    const p3 = Math.min(100, cPct + 18);

    el.curlFlapCylinder.style.background = `linear-gradient(${flapGrad.angleDeg.toFixed(
      1
    )}deg, rgba(16, 10, 5, ${foldDark.toFixed(2)}) ${Math.max(
      0,
      cPct - 0.5
    ).toFixed(1)}%, rgba(255, 250, 240, ${hiAlpha.toFixed(2)}) ${p1.toFixed(
      1
    )}%, rgba(255, 252, 246, ${(hiAlpha * 0.42).toFixed(2)}) ${p2.toFixed(
      1
    )}%, transparent ${p3.toFixed(1)}%)`;

    return { px, py, progress };
  }

  function animateCurvedTurn(rawTargetIdx, direction, pullFromTop = false, fromPoint = null) {
    if (!state.pages.length) return;
    const desktop = isDesktopSpread();
    let targetIdx = Math.max(0, Math.min(rawTargetIdx, state.pages.length - 1));
    if (desktop && targetIdx % 2 === 1) {
      targetIdx -= 1;
    }

    if (state.isFlipping && !fromPoint) {
      const committed =
        state.pendingFlipTarget !== null ? state.pendingFlipTarget : state.currentPageIndex;
      clearFlipAnimation();
      state.currentPageIndex = committed;
      renderSpread();
      if (targetIdx === state.currentPageIndex) return;
    }

    if (targetIdx === state.currentPageIndex && !fromPoint) return;

    if (prefersReducedMotion()) {
      clearFlipAnimation();
      state.currentPageIndex = targetIdx;
      renderSpread();
      playPaperTurnSound();
      return;
    }

    const activeCy = fromPoint ? fromPoint.cy : pullFromTop ? 0 : el.bookSpread.clientHeight;
    const session = fromPoint
      ? fromPoint.session
      : beginCurlSession(targetIdx, direction, activeCy);

    state.isFlipping = true;
    const isCancel = Boolean(fromPoint && fromPoint.cancel);
    state.pendingFlipTarget = isCancel ? state.currentPageIndex : targetIdx;
    if (!fromPoint) {
      playPaperTurnSound();
    }

    if (!isCancel) {
      syncLocalMp3ForPageIndex(targetIdx, { isBookOpen: true });
    }
    const { W, H, cy } = session;
    const startPx = fromPoint ? fromPoint.px : direction === 'next' ? W - 2 : 2;
    const startPy = fromPoint ? fromPoint.py : cy;
    const endPx = isCancel
      ? direction === 'next'
        ? W
        : 0
      : direction === 'next'
      ? -W
      : 2 * W;
    const endPy = cy;

    // Snappy, airy paper momentum (instant lift-off via cubic ease-out)
    const duration = fromPoint ? (isCancel ? 165 : 210) : desktop ? 340 : 240;
    const startTime = performance.now();

    const stepFrame = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out: immediate responsive motion on Frame 1, silky deceleration
      const ease = 1 - Math.pow(1 - t, 3);

      const curPx = startPx + (endPx - startPx) * ease;
      let curPy = startPy + (endPy - startPy) * ease;

      // Graceful light diagonal-arc lift on desktop auto-turns
      if (!fromPoint && desktop) {
        const arc = Math.sin(Math.PI * ease);
        if (cy > H / 2) {
          curPy = cy - 0.16 * H * arc;
        } else {
          curPy = cy + 0.14 * H * arc;
        }
      }

      updateCurlFrame(session, curPx, curPy);

      if (t < 1) {
        state.animRafId = requestAnimationFrame(stepFrame);
      } else {
        clearFlipAnimation();
        if (!isCancel) {
          state.currentPageIndex = targetIdx;
        }
        renderSpread();
      }
    };

    state.animRafId = requestAnimationFrame(stepFrame);
  }

  function goToPageAnimated(zeroBasedPageIdx) {
    if (!state.isOpen) {
      openBook(zeroBasedPageIdx);
      return;
    }
    const dir = zeroBasedPageIdx >= state.currentPageIndex ? 'next' : 'prev';
    animateCurvedTurn(zeroBasedPageIdx, dir, false);
  }

  function isTypingInFormControl() {
    const active = document.activeElement;
    if (!active) return false;
    const tag = active.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      Boolean(active.isContentEditable)
    );
  }

  function paginateAndRender({
    preserveEntry = false,
    targetEntryId = null,
    preserveKind = null,
  } = {}) {
    const prevEntryId = targetEntryId || (preserveEntry ? getActiveEntryId() : null);
    let effectiveKind = preserveKind;
    if (!effectiveKind && preserveEntry && !prevEntryId && state.pages.length) {
      const curPg = state.pages[state.currentPageIndex];
      if (curPg && curPg.kind && curPg.kind !== 'entry' && curPg.kind !== 'flyleaf') {
        effectiveKind = curPg.kind;
      }
    }

    paginateBook();

    if (effectiveKind) {
      const kIdx = state.pages.findIndex((p) => p.kind === effectiveKind);
      if (kIdx !== -1) {
        state.currentPageIndex =
          isDesktopSpread() && kIdx % 2 === 1 ? kIdx - 1 : kIdx;
      }
    } else if (prevEntryId && state.entryStartPages[prevEntryId]) {
      const targetIdx = state.entryStartPages[prevEntryId] - 1;
      state.currentPageIndex =
        isDesktopSpread() && targetIdx % 2 === 1 ? targetIdx - 1 : targetIdx;
    }

    renderSpread();
  }

  function syncCoverInnerPage() {
    el.coverInnerPageSlot.innerHTML = '';
    for (const child of el.pageLeft.children) {
      if (!child.classList.contains('page-corner-curl')) {
        el.coverInnerPageSlot.appendChild(child.cloneNode(true));
      }
    }
  }

  function hashPinSync(pin) {
    const raw = `diary2026-brass:${String(pin || '')}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < raw.length; i += 1) {
      const ch = raw.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 ^= ch + (i * 17);
      h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
    }
    return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
  }

  function updateCoverPadlockUI() {
    if (!el.coverPadlock) return;
    const locked = Boolean(state.pinHash);
    el.coverPadlock.classList.toggle('is-hidden', !locked);
    el.coverPadlock.classList.toggle('is-unlocked', locked && state.coverUnlockedThisSession);
    if (el.pinStatusText && el.btnRemovePin) {
      el.pinStatusText.textContent = locked
        ? 'Status: Sampul dilindungi PIN'
        : 'Status: Tidak terkunci';
      el.btnRemovePin.classList.toggle('is-hidden', !locked);
    }
  }

  function promptPinUnlock(onUnlocked) {
    if (!el.pinUnlockOverlay) {
      onUnlocked();
      return;
    }
    state.pendingUnlockAction = onUnlocked;
    el.pinUnlockError.classList.add('is-hidden');
    el.pinUnlockInput.value = '';
    el.pinUnlockOverlay.classList.remove('is-hidden');
    setTimeout(() => el.pinUnlockInput.focus(), 50);
  }

  function applyGiftModeUI({ showWelcome = false } = {}) {
    el.html.classList.toggle('is-gift-mode', Boolean(state.giftMode));
    if (el.btnExitGift) {
      el.btnExitGift.classList.toggle('is-hidden', !state.giftMode || state.giftUrlForced);
    }
    if (el.btnResetSeed) {
      el.btnResetSeed.classList.toggle('gift-hidden-el', Boolean(state.giftMode));
    }
    if (el.importMdInput) {
      const lbl = el.importMdInput.closest('label');
      if (lbl) lbl.classList.toggle('gift-hidden-el', Boolean(state.giftMode));
    }
    if (el.privacyBackupSection) {
      el.privacyBackupSection.classList.toggle('is-hidden', Boolean(state.giftMode));
    }
    updateReplyInboxBadge();
    if (el.btnToggleGiftMode) {
      el.btnToggleGiftMode.textContent = state.giftMode
        ? 'Matikan Mode Hadiah'
        : 'Pratinjau Mode Hadiah';
    }
    if (showWelcome && state.giftMode && el.giftWelcomeOverlay) {
      ensureBookHeirloomFields(state.book);
      const gc = state.book.giftConfig || {};
      el.giftWelcomeHeading.textContent =
        gc.heading || 'Untuk Kamu, Tokoh di Balik Halaman Oktober';
      el.giftWelcomeBody.textContent =
        gc.greeting ||
        'Buku kecil ini ditulis diam-diam sepanjang 2026 — tentang jatuh bangun dan rasa syukur.';
      el.giftWelcomeSender.textContent = gc.sender || '— Riski';
      el.giftWelcomeOverlay.classList.remove('is-hidden');
    } else if (el.giftWelcomeOverlay) {
      el.giftWelcomeOverlay.classList.add('is-hidden');
    }
  }

  function openPrivacyModal() {
    closeTocDrawer();
    closeMusicPanel();
    ensureBookHeirloomFields(state.book);
    updateCoverPadlockUI();
    el.pinSetupInput.value = '';
    el.giftHeadingInput.value = state.book.giftConfig.heading || '';
    el.giftGreetingInput.value = state.book.giftConfig.greeting || '';
    if (el.giftWaInput) {
      el.giftWaInput.value = state.book.giftConfig.whatsappNumber || '';
    }
    el.privacyModal.classList.remove('is-hidden');
  }

  function closePrivacyModal() {
    if (el.privacyModal) el.privacyModal.classList.add('is-hidden');
  }

  /* Reading Desk Atmosphere Layer */
  let atmoParticles = [];
  let atmoCanvasSize = { w: 0, h: 0 };

  function resolveAtmosphereSeason() {
    const slot = resolveLocalSlotForPageIndex(state.currentPageIndex) || 'pembuka-2026';
    const leftPage = state.pages[state.currentPageIndex];
    const rightPage = isDesktopSpread() ? state.pages[state.currentPageIndex + 1] : null;
    const isStarKind = (pg) =>
      pg &&
      (pg.kind === 'time-capsule' ||
        pg.kind === 'poem' ||
        pg.kind === 'reader-reply' ||
        pg.kind === 'author-quotes');
    if (isStarKind(leftPage) || isStarKind(rightPage)) return 'stars';
    if (slot === 'april-2026' || slot === 'untuk-kamu-2026' || slot === 'terima-kasih-oktober-2026') {
      return 'leaves';
    }
    if (
      slot === 'oktober-telepon' ||
      slot === 'desember-21-senyap-2026' ||
      slot === 'pembuka-2026' ||
      state.rainEnabled
    ) {
      return 'rain';
    }
    if (
      slot === 'desember-2026' ||
      slot === 'desember-kesempatan-2026' ||
      slot === 'desember-pelabuhanku-2026' ||
      slot === 'desember-20-2026' ||
      slot === 'orang-terindah-2026' ||
      slot === 'akhir-2026-kita-ke-sana' ||
      slot === 'desember-22-melepaskan-2026' ||
      slot === 'desember-23-penutup-2026' ||
      slot === 'the-end-2026-doa'
    ) {
      return 'stars';
    }
    return 'dusk';
  }

  function resolveDeskMoodBackdrop() {
    if (!state.isOpen || !state.pages.length) return 'prolog';
    const leftPg = state.pages[state.currentPageIndex];
    const rightPg = isDesktopSpread() ? state.pages[state.currentPageIndex + 1] : null;
    const hasKind = (k) => (leftPg && leftPg.kind === k) || (rightPg && rightPg.kind === k);

    if (
      hasKind('poem') ||
      hasKind('time-capsule') ||
      hasKind('reader-reply') ||
      hasKind('author-quotes')
    ) {
      return 'magrib';
    }
    if (hasKind('gallery') || hasKind('mood-arc') || hasKind('timeline')) {
      return 'agustus';
    }

    const slot = resolveLocalSlotForPageIndex(state.currentPageIndex);
    if (slot === 'pembuka-2026') return 'prolog';
    if (slot === 'maret-ulang-tahun-2026') return 'agustus';
    if (slot === 'april-2026') return 'april';
    if (slot === 'agustus-2026') return 'agustus';
    if (slot === 'oktober-awal') return 'oktober-awal';
    if (slot === 'oktober-telepon') return 'oktober-telepon';
    if (slot === 'oktober-jeda' || slot === 'desember-21-senyap-2026') return 'oktober-jeda';
    if (slot === 'untuk-kamu-2026' || slot === 'terima-kasih-oktober-2026') return 'surat';
    if (
      slot === 'desember-2026' ||
      slot === 'desember-20-2026' ||
      slot === 'desember-22-melepaskan-2026' ||
      slot === 'desember-23-penutup-2026' ||
      slot === 'the-end-2026-doa'
    ) {
      return 'desember';
    }
    if (
      slot === 'desember-kesempatan-2026' ||
      slot === 'desember-pelabuhanku-2026' ||
      slot === 'orang-terindah-2026' ||
      slot === 'akhir-2026-kita-ke-sana'
    ) {
      return 'magrib';
    }

    const entryId = getActiveEntryId();
    const entry = entryId ? state.book.entries.find((e) => e.id === entryId) : null;
    const mood = entry ? entry.mood : '';
    if (mood === 'Bahagia') return 'oktober-awal';
    if (mood === 'Bersyukur') return 'agustus';
    if (mood === 'Berharap') return 'magrib';
    if (mood === 'Rindu') return 'surat';
    if (mood === 'Sedih') return 'april';
    if (mood === 'Tenang') return 'desember';
    return 'prolog';
  }

  function syncDeskMoodBackdrop() {
    if (!el.deskMoodBackdrop) return;
    const nextMood = resolveDeskMoodBackdrop();
    if (nextMood !== state.deskMoodBackdrop) {
      state.deskMoodBackdrop = nextMood;
    }
    el.deskMoodBackdrop.setAttribute('data-mood-backdrop', nextMood);
  }

  function seedAtmosphereParticles(season, w, h) {
    const count = season === 'rain' ? 30 : season === 'leaves' ? 14 : 22;
    const list = [];
    for (let i = 0; i < count; i += 1) {
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: season === 'rain' ? -0.45 : (Math.random() - 0.5) * 0.35,
        vy:
          season === 'rain'
            ? 3.2 + Math.random() * 2.2
            : season === 'leaves'
            ? 0.4 + Math.random() * 0.45
            : -0.18 - Math.random() * 0.25,
        size:
          season === 'rain'
            ? 10 + Math.random() * 12
            : season === 'leaves'
            ? 4.5 + Math.random() * 3.5
            : 1.5 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.42,
      });
    }
    atmoParticles = list;
  }

  function syncAtmosphereWithSpread() {
    const nextSeason = resolveAtmosphereSeason();
    if (nextSeason !== state.atmosphereSeason) {
      state.atmosphereSeason = nextSeason;
      if (atmoCanvasSize.w > 0) {
        seedAtmosphereParticles(nextSeason, atmoCanvasSize.w, atmoCanvasSize.h);
      }
    }
  }

  function startAtmosphereLoop() {
    const canvas = el.deskAtmosphereCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      atmoCanvasSize = { w, h };
      seedAtmosphereParticles(state.atmosphereSeason, w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    let lastTick = 0;
    const tick = (ts) => {
      state.atmosphereRafId = requestAnimationFrame(tick);
      if (
        !state.atmosphereEnabled ||
        prefersReducedMotion() ||
        document.hidden ||
        state.isFlipping ||
        state.isCoverAnimating
      ) {
        return;
      }
      if (ts - lastTick < 32) return;
      lastTick = ts;

      const { w, h } = atmoCanvasSize;
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      const isNight = state.theme === 'lamp';
      const season = state.atmosphereSeason;

      for (const p of atmoParticles) {
        p.phase += 0.03;
        p.x += p.vx + (season === 'leaves' ? Math.sin(p.phase) * 0.45 : 0);
        p.y += p.vy;

        if (p.y > h + 20) p.y = -18;
        if (p.y < -20) p.y = h + 18;
        if (p.x > w + 20) p.x = -18;
        if (p.x < -20) p.x = w + 18;

        ctx.save();
        if (season === 'rain') {
          ctx.strokeStyle = isNight
            ? `rgba(210, 224, 240, ${p.alpha * 0.42})`
            : `rgba(110, 128, 146, ${p.alpha * 0.36})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 3, p.y + p.size);
          ctx.stroke();
        } else if (season === 'leaves') {
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.sin(p.phase) * 0.65);
          ctx.fillStyle = isNight
            ? `rgba(202, 162, 114, ${p.alpha * 0.52})`
            : `rgba(148, 116, 78, ${p.alpha * 0.48})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.46, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (season === 'stars') {
          const glow = p.alpha * (0.55 + 0.45 * Math.sin(p.phase * 1.4));
          ctx.fillStyle = isNight
            ? `rgba(246, 212, 140, ${glow})`
            : `rgba(168, 122, 66, ${glow * 0.72})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isNight
            ? `rgba(232, 198, 144, ${p.alpha * 0.45})`
            : `rgba(148, 118, 84, ${p.alpha * 0.38})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };
    state.atmosphereRafId = requestAnimationFrame(tick);
  }

  function openBook(targetPageIdx = 0, withCoverSwing = true) {
    if (state.isCoverAnimating) return;
    if (state.pinHash && !state.coverUnlockedThisSession) {
      promptPinUnlock(() => openBook(targetPageIdx, withCoverSwing));
      return;
    }
    if (state.isOpen) {
      goToPageAnimated(targetPageIdx);
      return;
    }

    if (!state.pages.length) {
      paginateBook();
    }
    const desktop = isDesktopSpread();
    let idx = Math.max(0, Math.min(targetPageIdx, Math.max(0, state.pages.length - 1)));
    if (desktop && idx % 2 === 1) idx -= 1;
    state.currentPageIndex = idx;
    state.localUserPaused = false;
    state.localServerBlocked = false;
    renderSpread();
    syncLocalMp3ForPageIndex(idx, { isBookOpen: true });

    syncCoverInnerPage();
    el.coverActions.classList.add('is-hidden');
    el.pageNav.classList.remove('is-hidden');
    el.btnCoverToggle.setAttribute('aria-label', 'Tutup buku dan lihat sampul');
    el.btnCoverToggle.querySelector('.tool-label').textContent = 'Sampul';

    playPaperTurnSound();
    if (withCoverSwing && !prefersReducedMotion()) {
      state.isCoverAnimating = true;
      el.coverBookCard.classList.remove('is-settled-open');
      el.bookView.classList.add('is-cover-animating');
      void el.bookShell.offsetWidth;

      el.bookView.classList.remove('is-closed');
      el.coverBookCard.classList.add('is-open-angle');

      const waitMs = desktop ? 600 : 440;
      setTimeout(() => {
        state.isCoverAnimating = false;
        state.isOpen = true;
        el.bookView.classList.remove('is-cover-animating');
        el.coverBookCard.classList.add('is-settled-open');
        syncDeskMoodBackdrop();
        recordLastReadBookmark();
      }, waitMs);
    } else {
      state.isOpen = true;
      el.bookView.classList.remove('is-closed', 'is-cover-animating');
      el.coverBookCard.classList.add('is-open-angle', 'is-settled-open');
      syncDeskMoodBackdrop();
      recordLastReadBookmark();
    }
  }

  function syncRecapActiveChapter() {
    if (!el.recapChapters || !el.recapVideo) return;
    const sec = Number(el.recapVideo.currentTime) || 0;
    const chips = Array.from(el.recapChapters.querySelectorAll('.recap-chip'));
    let activeIdx = 0;
    chips.forEach((chip, idx) => {
      const start = Number(chip.getAttribute('data-recap-sec')) || 0;
      if (sec >= start - 0.2) activeIdx = idx;
    });
    chips.forEach((chip, idx) => {
      chip.classList.toggle('is-active', idx === activeIdx);
    });
  }

  function openRecapCinema({ fromBookClose = false, autoplay = false } = {}) {
    if (!el.recapCinemaOverlay || !el.recapVideo) return;
    // Pause all background diary audio cleanly so Riski's narration has full stage
    if (state.localPlaying) {
      pauseLocalMp3({ userInitiated: true });
    }
    if (state.ambientPlaying) {
      stopAmbientMusic();
    }
    if (el.recapOverlayNote) {
      el.recapOverlayNote.textContent = fromBookClose
        ? 'Seluruh lembaran 2026 telah selesai dibaca — pasang earphone untuk pengalaman terbaik.'
        : 'Film Recap Penutup Diary 2026 — perjalanan setahun penuh bersama suara Riski.';
    }
    state.recapCinemaOpen = true;
    el.recapCinemaOverlay.classList.remove('is-hidden');
    if (el.recapPlayOverlay) {
      el.recapPlayOverlay.classList.remove('is-hidden');
    }
    syncRecapActiveChapter();
    if (autoplay) {
      const p = el.recapVideo.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (el.recapPlayOverlay) el.recapPlayOverlay.classList.add('is-hidden');
        }).catch(() => {
          if (el.recapPlayOverlay) el.recapPlayOverlay.classList.remove('is-hidden');
        });
      }
    }
  }

  function closeRecapCinema() {
    if (!el.recapCinemaOverlay) return;
    if (el.recapVideo && !el.recapVideo.paused) {
      el.recapVideo.pause();
    }
    state.recapCinemaOpen = false;
    el.recapCinemaOverlay.classList.add('is-hidden');
  }

  function closeToCover(withCoverSwing = true, opts = {}) {
    if (state.isCoverAnimating || !state.isOpen) return;
    const shouldTriggerRecap = Boolean(
      opts.launchRecap || (state.hasReachedBookEnd && !opts.skipRecap)
    );
    state.hasReachedBookEnd = false;
    clearFlipAnimation();
    syncLocalMp3ForPageIndex(0, { isBookOpen: false });
    state.localUserPaused = false;
    if (state.ambientPlaying) {
      stopAmbientMusic();
    }
    syncCoverInnerPage();
    renderCoverStats();

    el.pageNav.classList.add('is-hidden');
    el.coverActions.classList.remove('is-hidden');

    if (withCoverSwing && !prefersReducedMotion()) {
      const desktop = isDesktopSpread();
      state.isCoverAnimating = true;
      state.isOpen = false;

      el.coverBookCard.style.transition = 'none';
      el.coverBookCard.classList.remove('is-settled-open');
      el.coverBookCard.classList.add('is-open-angle');
      el.bookView.classList.add('is-cover-animating');
      void el.coverBookCard.offsetWidth;
      el.coverBookCard.style.transition = '';

      playPaperTurnSound();
      el.bookView.classList.add('is-closed');
      el.coverBookCard.classList.remove('is-open-angle');

      const waitMs = desktop ? 600 : 440;
      setTimeout(() => {
        state.isCoverAnimating = false;
        el.bookView.classList.remove('is-cover-animating');
        state.currentPageIndex = 0;
        renderSpread();
        renderCoverResumeButton();
        if (shouldTriggerRecap) {
          openRecapCinema({ fromBookClose: true, autoplay: Boolean(opts.launchRecap) });
        }
      }, waitMs);
    } else {
      state.isOpen = false;
      el.bookView.classList.add('is-closed');
      el.bookView.classList.remove('is-cover-animating');
      el.coverBookCard.classList.remove('is-open-angle', 'is-settled-open');
      state.currentPageIndex = 0;
      renderSpread();
      renderCoverResumeButton();
      if (shouldTriggerRecap) {
        openRecapCinema({ fromBookClose: true, autoplay: Boolean(opts.launchRecap) });
      }
    }
  }

  function flipNext() {
    if (!state.isOpen) {
      openBook(0, true);
      return;
    }
    const baseIdx =
      state.isFlipping && state.pendingFlipTarget !== null
        ? state.pendingFlipTarget
        : state.currentPageIndex;
    const step = isDesktopSpread() ? 2 : 1;
    if (baseIdx + step < state.pages.length) {
      animateCurvedTurn(baseIdx + step, 'next', false);
    }
  }

  function flipPrev() {
    if (!state.isOpen) return;
    const baseIdx =
      state.isFlipping && state.pendingFlipTarget !== null
        ? state.pendingFlipTarget
        : state.currentPageIndex;
    const step = isDesktopSpread() ? 2 : 1;
    if (baseIdx - step >= 0) {
      animateCurvedTurn(baseIdx - step, 'prev', false);
    } else if (baseIdx > 0) {
      animateCurvedTurn(0, 'prev', false);
    }
  }

  function jumpToEntry(entryId) {
    closeTocDrawer();
    if (!state.pages.length) {
      paginateBook();
    }
    const startPage = state.entryStartPages[entryId];
    if (!state.isOpen) {
      const targetIdx = startPage ? startPage - 1 : 0;
      openBook(targetIdx, true);
      return;
    }

    if (startPage) {
      const targetIdx = startPage - 1;
      const dir = targetIdx >= state.currentPageIndex ? 'next' : 'prev';
      animateCurvedTurn(targetIdx, dir, false);
    }
  }

  /* ------------------------------------------------------------------------
     Table of Contents & Search Drawer
     ------------------------------------------------------------------------ */

  function openTocDrawer() {
    if (!state.pages.length && state.isOpen) {
      paginateBook();
    }
    renderTocDrawer();
    el.tocBackdrop.classList.remove('is-hidden');
    el.tocDrawer.classList.add('is-open');
    el.tocDrawer.setAttribute('aria-hidden', 'false');
    el.btnToc.setAttribute('aria-expanded', 'true');
    setTimeout(() => el.tocSearchInput.focus(), 120);
  }

  function closeTocDrawer() {
    el.tocDrawer.classList.remove('is-open');
    el.tocBackdrop.classList.add('is-hidden');
    el.tocDrawer.setAttribute('aria-hidden', 'true');
    el.btnToc.setAttribute('aria-expanded', 'false');
    state.resetArmed = false;
    el.btnResetSeed.textContent = 'Pulihkan Asli';
  }

  function renderTocDrawer() {
    el.tocMoodFilters.innerHTML = '';
    const filterOptions = ['Semua', ...MOODS];
    for (const mood of filterOptions) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'filter-pill';
      if (state.activeMoodFilter === mood) pill.classList.add('is-active');
      pill.textContent = mood;
      pill.addEventListener('click', () => {
        state.activeMoodFilter = mood;
        renderTocDrawer();
      });
      el.tocMoodFilters.appendChild(pill);
    }

    const query = state.searchQuery.trim().toLowerCase();
    const filtered = state.book.entries.filter((entry) => {
      const matchesMood =
        state.activeMoodFilter === 'Semua' || entry.mood === state.activeMoodFilter;
      if (!matchesMood) return false;
      if (!query) return true;
      const epiText = entry.epigraph
        ? `${entry.epigraph.quote} ${entry.epigraph.author} ${entry.epigraph.book}`
        : '';
      const hay = `${entry.title} ${entry.chapterTag} ${entry.dateDisplay} ${epiText} ${entry.content}`.toLowerCase();
      return hay.includes(query);
    });

    el.tocList.innerHTML = '';
    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'drawer-empty';
      empty.textContent = 'Tidak ada catatan yang cocok dengan pencarianmu.';
      el.tocList.appendChild(empty);
      return;
    }

    const activeId = getActiveEntryId();
    for (const entry of filtered) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'drawer-entry-card';
      if (entry.id === activeId && state.isOpen) {
        card.classList.add('is-current');
      }

      const top = document.createElement('div');
      top.className = 'drawer-entry-top';
      const pageNum = state.entryStartPages[entry.id]
        ? `Hal. ${state.entryStartPages[entry.id]}`
        : `${formatNumberId(countWords(entry.content))} kata`;
      top.innerHTML = `<span>${escapeHtml(
        entry.chapterTag || 'Catatan'
      )} · ${escapeHtml(
        entry.dateDisplay || formatIndonesianDate(entry.date)
      )}</span><span>${escapeHtml(pageNum)}</span>`;

      const title = document.createElement('h3');
      title.className = 'drawer-entry-title';
      title.textContent = entry.title;

      const snippet = document.createElement('p');
      snippet.className = 'drawer-entry-snippet';
      snippet.textContent = entry.content
        .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
        .replace(/[#>*_`-]+/g, '')
        .trim();

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(snippet);
      card.addEventListener('click', () => jumpToEntry(entry.id));
      el.tocList.appendChild(card);
    }
  }

  /* ------------------------------------------------------------------------
     Diary Writing & Editing Sheet
     ------------------------------------------------------------------------ */

  function renderMoodPicker(selectedMood) {
    el.moodPicker.innerHTML = '';
    for (const mood of MOODS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-pill';
      if (mood === selectedMood) btn.classList.add('is-selected');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', mood === selectedMood ? 'true' : 'false');
      btn.textContent = mood;
      btn.addEventListener('click', () => renderMoodPicker(mood));
      el.moodPicker.appendChild(btn);
    }
  }

  function getSelectedMood() {
    const active = el.moodPicker.querySelector('.mood-pill.is-selected');
    return active ? active.textContent : 'Reflektif';
  }

  function updateEditorWordCount() {
    const wc = countWords(el.inputContent.value);
    el.editorWordCount.textContent = `${formatNumberId(wc)} kata`;
  }

  function insertTextAtCursor(blockText, toastMsg) {
    const ta = el.inputContent;
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    const before = ta.value.slice(0, start);
    const after = ta.value.slice(end);
    const prefix = before && !before.endsWith('\n\n') ? (before.endsWith('\n') ? '\n' : '\n\n') : '';
    const suffix = after && !after.startsWith('\n\n') ? (after.startsWith('\n') ? '\n' : '\n\n') : '\n\n';

    ta.value = `${before}${prefix}${blockText}${suffix}${after}`;
    const newCursorPos = before.length + prefix.length + blockText.length + suffix.length;
    ta.focus();
    ta.setSelectionRange(newCursorPos, newCursorPos);
    updateEditorWordCount();
    saveDraftIfNew();
    showToast(toastMsg);
  }

  function insertQuotePresetIntoEditor() {
    const idx = parseInt(el.quotePresetSelect.value, 10) || 0;
    const preset = QUOTE_PRESETS[idx] || QUOTE_PRESETS[0];
    const block = `Di tengah perasaan itu, aku teringat pada sebaris kalimat dari sebuah buku:\n\n> "${preset.quote}"\n> — ${preset.author}, *${preset.book}*`;
    insertTextAtCursor(block, `Kutipan ${preset.author} disisipkan.`);
  }

  function insertSketchPresetIntoEditor() {
    const idx = parseInt(el.sketchPresetSelect.value, 10) || 0;
    const sketch = SKETCH_PRESETS[idx] || SKETCH_PRESETS[0];
    const block = `![${sketch.alt}](${sketch.src})`;
    insertTextAtCursor(block, 'Sketsa pensil disisipkan.');
  }

  const PHOTO_PRESETS = [
    { src: 'photos/prolog-riski-jaket.jpg', caption: 'Riski, di sela hari-hari awal tahun yang diam-diam kujalani' },
    { src: 'photos/prolog-mata-monokrom.jpg', caption: 'Tatapan sunyi yang masih mencari alasan untuk kembali berbinar' },
    { src: 'photos/agustus-kse-tangga.jpg', caption: 'Langkah bersama di tangga kampus bersama keluarga KSE UINSU' },
    { src: 'photos/agustus-kse-tiga-sahabat.jpg', caption: 'Bersama saudara seperjuangan di rumah kedua PKSE UINSU' },
    { src: 'photos/agustus-kse-aula.jpg', caption: 'Riuh hangat keluarga besar PKSE UINSU — tempat pulang kedua' },
    { src: 'photos/oktober-kse-raker.jpg', caption: 'Suasana Upgrading & Rapat Kerja PKSE UINSU, titik awal semuanya' },
    { src: 'photos/oktober-kse-raker-ramai.jpg', caption: 'Kebersamaan di kegiatan KSE hari itu — saat perhatianku mulai tertambat' },
    { src: 'photos/oktober-bioskop-mieayam.jpg', caption: 'Seporsi Mie Ayam Sebelum Mati di layar bioskop — sore yang tak terlupakan' },
    { src: 'photos/oktober-lampu-rotan.jpg', caption: 'Hangat cahaya malam itu — kenangan sederhana yang terasa begitu indah' },
    { src: 'photos/wanita-spesial-batik.jpg', caption: 'Tak pernah ada foto kita berdua — hanya potret dari arsip KSE ini yang kusimpan baik-baik' },
    { src: 'photos/desember-kucing-tidur.jpg', caption: 'Teman sunyi di malam-malam Desember — tenang, hangat, dan apa adanya' },
    { src: 'photos/wanita-spesial-blazer.jpg', caption: 'Sosok spesial di balik cerita — tetap kudamba dan kusebut baik-baik dalam doa' },
    { src: 'photos/desember-buket-bunga.jpg', caption: 'Buket bunga 6 Desember — ternyata memang terlalu besar untuk disembunyikan, haha' },
    { src: 'photos/desember-naila-buket.jpg', caption: 'Senyum bahagianya saat memeluk bunga pertama yang kuberikan di tanggal 6 Desember' },
    { src: 'photos/orang-terindah-hijab-biru.jpg', caption: 'Tatapan teduh yang tanpa kusadari selalu sanggup meredakan riuh di kepalaku' },
    { src: 'photos/orang-terindah-boneka-senyum.jpg', caption: 'Senyum tipis yang sederhana bersama dua boneka lucumu—cukup untuk membuat hariku terasa utuh' },
    { src: 'photos/orang-terindah-boneka-gemas.jpg', caption: 'Bahkan saat ekspresinya sedikit cemberut begini, tetap saja ada manis yang sulit kujelaskan' },
    { src: 'photos/orang-terindah-mukena-heart.jpg', caption: 'Sisi paling hangat, manis, dan meneduhkan—semoga segala doa baikmu selalu diaminkan langit' },
    { src: 'photos/orang-terindah-boneka-teduh.jpg', caption: 'Binar mata yang tenang dan tulus—alasan mengapa aku ingin menjaga cerita ini jauh lebih lama' },
  ];

  function resolveImageAssetUrl(src) {
    if (!src) return '';
    return (
      (window.DIARY_PHOTO_ASSETS && window.DIARY_PHOTO_ASSETS[src]) ||
      (state.book && state.book.uploadedPhotos && state.book.uploadedPhotos[src]) ||
      (window.DIARY_SKETCH_ASSETS && window.DIARY_SKETCH_ASSETS[src]) ||
      src
    );
  }

  function openPhotoLightbox(src, caption, style, entryId = '') {
    if (!el.photoLightbox || !src) return;
    const resolved = resolveImageAssetUrl(src);
    el.lightboxImg.src = resolved;
    el.lightboxImg.alt = caption || 'Potret Kenangan';
    el.lightboxFrame.className = `lightbox-frame is-style-${style || 'warm'}`;
    el.lightboxCaption.textContent = caption || '';
    el.lightboxCaption.classList.toggle('is-hidden', !caption);

    const activeId = getActiveEntryId();
    state.lightboxEntryId = entryId && entryId !== activeId ? entryId : '';
    if (el.lightboxActions && el.btnLightboxJump) {
      if (state.lightboxEntryId) {
        const targetEntry = state.book.entries.find((e) => e.id === state.lightboxEntryId);
        el.btnLightboxJump.textContent = targetEntry
          ? `Buka Bab: ${targetEntry.chapterTag || targetEntry.title.slice(0, 18)}`
          : 'Buka Bab Terkait';
        el.lightboxActions.classList.remove('is-hidden');
      } else {
        el.lightboxActions.classList.add('is-hidden');
      }
    }

    el.photoLightbox.classList.remove('is-hidden');
  }

  function closePhotoLightbox() {
    if (!el.photoLightbox) return;
    el.photoLightbox.classList.add('is-hidden');
    el.lightboxImg.src = '';
    state.lightboxEntryId = null;
    if (el.lightboxActions) el.lightboxActions.classList.add('is-hidden');
  }

  function insertPhotoPresetIntoEditor() {
    const idx = parseInt(el.photoPresetSelect.value, 10) || 0;
    const preset = PHOTO_PRESETS[idx] || PHOTO_PRESETS[0];
    const style = (el.photoStyleSelect && el.photoStyleSelect.value) || 'warm';
    const customCap = el.photoCaptionInput ? el.photoCaptionInput.value.trim() : '';
    const caption = (customCap || preset.caption).replace(/[\]|()]/g, '');
    const block = `![polaroid:${style}|${caption}](${preset.src})`;
    insertTextAtCursor(block, 'Foto Polaroid disisipkan ke catatan.');
  }

  function convertCanvasToPencilSketch(canvas, ctx, w, h) {
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const total = w * h;
    const gray = new Float32Array(total);
    for (let i = 0; i < total; i += 1) {
      const p = i * 4;
      gray[i] = (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255;
    }

    // Fast separable box blur on inverted luminance for Color-Dodge pencil strokes
    const rad = 7;
    const tmp = new Float32Array(total);
    const blur = new Float32Array(total);
    for (let y = 0; y < h; y += 1) {
      const rowOff = y * w;
      for (let x = 0; x < w; x += 1) {
        let sum = 0;
        let cnt = 0;
        const x0 = Math.max(0, x - rad);
        const x1 = Math.min(w - 1, x + rad);
        for (let k = x0; k <= x1; k += 1) {
          sum += 1 - gray[rowOff + k];
          cnt += 1;
        }
        tmp[rowOff + x] = sum / cnt;
      }
    }
    for (let x = 0; x < w; x += 1) {
      for (let y = 0; y < h; y += 1) {
        let sum = 0;
        let cnt = 0;
        const y0 = Math.max(0, y - rad);
        const y1 = Math.min(h - 1, y + rad);
        for (let k = y0; k <= y1; k += 1) {
          sum += tmp[k * w + x];
          cnt += 1;
        }
        blur[y * w + x] = sum / cnt;
      }
    }

    for (let y = 0; y < h; y += 1) {
      const ny = (y - h * 0.5) / (h * 0.5);
      for (let x = 0; x < w; x += 1) {
        const idx = y * w + x;
        const nx = (x - w * 0.5) / (w * 0.5);
        const g = gray[idx];
        const b = blur[idx];
        const dodge = Math.min(1, g / Math.max(0.08, 1 - b * 0.96));
        let sketchVal = Math.pow(dodge, 2.2);

        // Airy diagonal 2B shading for darker shadows only
        if (g < 0.42) {
          const hatch = 0.5 + 0.5 * Math.sin((0.74 * x + 0.67 * y) * 1.35);
          const shW = Math.min(1, (0.42 - g) / 0.36);
          const shade = 1 - shW * (0.06 + (1 - hatch) * 0.26);
          sketchVal = Math.min(sketchVal, shade);
        }
        if (sketchVal > 0.94) sketchVal = 1;

        const radDist = Math.sqrt(nx * nx + ny * ny);
        const vig = Math.max(0, Math.min(1, (radDist - 0.72) / 0.3));
        const vigS = vig * vig * (3 - 2 * vig);
        const finalV = sketchVal * (1 - vigS) + vigS;

        const p = idx * 4;
        data[p] = Math.round(finalV * 255);
        data[p + 1] = Math.round(Math.pow(finalV, 1.01) * 255);
        data[p + 2] = Math.round(Math.pow(finalV, 1.025) * 255);
        data[p + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  function handlePhotoUploadFile(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      showToast('Pilih file gambar (.jpg, .png, .webp).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 760;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height, 1));
        const nw = Math.max(1, Math.round(img.width * scale));
        const nh = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = nw;
        canvas.height = nh;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, nw, nh);
        ctx.drawImage(img, 0, 0, nw, nh);
        convertCanvasToPencilSketch(canvas, ctx, nw, nh);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
        const key = `upload://photo-${Date.now().toString(36)}.jpg`;
        if (!state.book.uploadedPhotos || typeof state.book.uploadedPhotos !== 'object') {
          state.book.uploadedPhotos = {};
        }
        state.book.uploadedPhotos[key] = dataUrl;
        const style = (el.photoStyleSelect && el.photoStyleSelect.value) || 'sketch';
        const customCap = el.photoCaptionInput ? el.photoCaptionInput.value.trim() : '';
        const fallbackCap = file.name.replace(/\.[^.]+$/, '').slice(0, 60) || 'Sketsa momen 2026';
        const caption = (customCap || fallbackCap).replace(/[\]|()]/g, '');
        insertTextAtCursor(`![polaroid:${style}|${caption}](${key})`, 'Foto diubah jadi sketsa pensil & disisipkan.');
      };
      img.onerror = () => showToast('Format gambar tidak dapat dibaca browser. Gunakan JPG/PNG.');
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function openEditorModal(entryId = null) {
    closeTocDrawer();
    state.editingId = entryId;
    el.deleteConfirmStep.classList.add('is-hidden');
    el.btnDeleteEntry.classList.remove('is-hidden');

    if (entryId) {
      const entry = state.book.entries.find((e) => e.id === entryId);
      if (!entry) return;
      el.editorKicker.textContent = 'Sunting Lembar Diary';
      el.editorModalTitle.textContent = 'Perbarui Catatan';
      el.inputTitle.value = entry.title;
      el.inputDate.value = entry.date || todayIsoLocal();
      el.inputChapter.value = entry.chapterTag || '';
      el.inputContent.value = entry.content || '';
      renderMoodPicker(entry.mood || 'Reflektif');
      el.deleteConfirmGroup.classList.remove('is-hidden');
    } else {
      el.editorKicker.textContent = 'Lembar Catatan Baru';
      el.editorModalTitle.textContent = 'Tulis di Buku Diary';

      let draft = null;
      try {
        draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      } catch {
        draft = null;
      }

      const isoToday = todayIsoLocal();
      const monthName = MONTHS_ID[parseInt(isoToday.split('-')[1], 10) - 1] || 'Catatan';

      el.inputTitle.value = (draft && draft.title) || '';
      el.inputDate.value = (draft && draft.date) || isoToday;
      el.inputChapter.value = (draft && draft.chapterTag) || monthName;
      el.inputContent.value = (draft && draft.content) || '';
      renderMoodPicker((draft && draft.mood) || 'Tenang');
      el.deleteConfirmGroup.classList.add('is-hidden');
    }

    updateEditorWordCount();
    el.editorModal.classList.remove('is-hidden');
    setTimeout(() => {
      if (!el.inputTitle.value) el.inputTitle.focus();
      else el.inputContent.focus();
    }, 60);
  }

  function closeEditorModal() {
    el.editorModal.classList.add('is-hidden');
    state.editingId = null;
  }

  function saveDraftIfNew() {
    if (state.editingId) return;
    try {
      const draft = {
        title: el.inputTitle.value,
        date: el.inputDate.value,
        chapterTag: el.inputChapter.value,
        mood: getSelectedMood(),
        content: el.inputContent.value,
      };
      if (draft.title || draft.content) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } else {
        localStorage.removeItem(DRAFT_KEY);
      }
    } catch {
      // Ignore draft storage error
    }
  }

  async function handleEditorSubmit(e) {
    e.preventDefault();
    const title = el.inputTitle.value.trim();
    const date = el.inputDate.value || todayIsoLocal();
    const chapterTag = el.inputChapter.value.trim() || 'Catatan';
    const mood = getSelectedMood();
    const content = el.inputContent.value.trim();

    if (!title || !content) {
      showToast('Judul dan isi catatan tidak boleh kosong.');
      return;
    }

    let targetId = state.editingId;
    const dateDisplay = formatIndonesianDate(date);

    if (state.editingId) {
      const idx = state.book.entries.findIndex((item) => item.id === state.editingId);
      if (idx !== -1) {
        state.book.entries[idx] = {
          ...state.book.entries[idx],
          title,
          date,
          dateDisplay:
            state.book.entries[idx].date === date && state.book.entries[idx].dateDisplay
              ? state.book.entries[idx].dateDisplay
              : dateDisplay,
          chapterTag,
          mood,
          content,
        };
      }
    } else {
      targetId = slugifyId(title);
      state.book.entries.push({
        id: targetId,
        title,
        chapterTag,
        date,
        dateDisplay,
        mood,
        isSeed: false,
        content,
      });
      localStorage.removeItem(DRAFT_KEY);
    }

    await persistBook();
    closeEditorModal();

    paginateBook();
    if (!state.isOpen) {
      const targetIdx = state.entryStartPages[targetId]
        ? state.entryStartPages[targetId] - 1
        : 0;
      openBook(targetIdx, true);
    } else {
      paginateAndRender({ targetEntryId: targetId });
    }

    showToast('Catatan berhasil disimpan ke buku.');
  }

  async function handleDeleteEntry() {
    if (!state.editingId) return;
    state.book.entries = state.book.entries.filter((e) => e.id !== state.editingId);

    if (state.book.entries.length === 0) {
      state.book.entries = cloneData(seedBook.entries);
      showToast('Buku tidak boleh kosong; catatan awal dipulihkan.');
    } else {
      showToast('Catatan telah dihapus dari buku.');
    }

    await persistBook();
    closeEditorModal();

    if (state.isOpen) {
      paginateAndRender();
      if (state.currentPageIndex >= state.pages.length) {
        state.currentPageIndex = Math.max(0, state.pages.length - 1);
      }
      renderSpread();
    } else {
      paginateAndRender();
    }
  }

  /* ------------------------------------------------------------------------
     Markdown (.md) Export & Import
     ------------------------------------------------------------------------ */

  function generateMarkdownDocument() {
    const lines = [];
    const editionSuffix = state.book.edition ? ` — ${state.book.edition}` : '';
    lines.push(`# ${state.book.bookTitle || 'DIARY 2026'}${editionSuffix}`);
    lines.push('');
    if (state.book.subtitle) {
      lines.push(`> *${state.book.subtitle}*`);
      lines.push('');
    }
    if (state.book.flyleafQuote && state.book.flyleafQuote.quote) {
      lines.push(
        `> "${state.book.flyleafQuote.quote}"\n> — ${state.book.flyleafQuote.author}, *${state.book.flyleafQuote.book}*`
      );
      lines.push('');
    }
    lines.push(`**${state.book.author || 'Riski'} · ${formatIndonesianDate(todayIsoLocal())}**`);
    lines.push('');
    lines.push('---');
    lines.push('');

    state.book.entries.forEach((entry, index) => {
      lines.push(`## ${entry.title}`);
      lines.push('');
      if (entry.dateDisplay || entry.mood) {
        lines.push(`*${entry.dateDisplay || ''}${entry.mood ? ` · ${entry.mood}` : ''}*`);
        lines.push('');
      }
      if (entry.epigraph && entry.epigraph.quote) {
        lines.push(
          `> "${entry.epigraph.quote}"\n> — ${entry.epigraph.author}, *${entry.epigraph.book}*`
        );
        lines.push('');
      }
      lines.push(entry.content.trim());
      lines.push('');
      if (index < state.book.entries.length - 1) {
        lines.push('---');
        lines.push('');
      }
    });

    return lines.join('\n');
  }

  function exportMarkdownFile() {
    const md = generateMarkdownDocument();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'diary-2026-ebook-riski.md';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('File diary-2026-ebook-riski.md diunduh.');
  }

  async function importMarkdownFile(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const rawLines = text.replace(/\r\n/g, '\n').split('\n');
      const parsedEntries = [];
      let current = null;
      let passedHeader = false;

      for (const line of rawLines) {
        if (
          !passedHeader &&
          (line.startsWith('# ') || line.startsWith('> ') || line.startsWith('**'))
        ) {
          continue;
        }
        if (!passedHeader && line.trim() === '---') {
          passedHeader = true;
          continue;
        }
        passedHeader = true;

        if (line.startsWith('## ')) {
          if (current) parsedEntries.push(current);
          const heading = line.slice(3).trim();
          const tag = heading.split(/\s*[—-]\s*/)[0] || 'Catatan';
          current = {
            id: slugifyId(heading),
            title: heading,
            chapterTag: tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase(),
            date: todayIsoLocal(),
            dateDisplay: formatIndonesianDate(todayIsoLocal()),
            mood: 'Reflektif',
            isSeed: false,
            lines: [],
          };
        } else {
          if (!current) {
            current = {
              id: 'pembuka-impor',
              title: 'PROLOG — TENTANG TAHUN YANG TERASA HAMBAR',
              chapterTag: 'Pembuka',
              date: todayIsoLocal(),
              dateDisplay: formatIndonesianDate(todayIsoLocal()),
              mood: 'Reflektif',
              isSeed: false,
              lines: [],
            };
          }
          current.lines.push(line);
        }
      }
      if (current) parsedEntries.push(current);

      const finalized = parsedEntries
        .map((e) => ({
          id: e.id,
          title: e.title,
          chapterTag: e.chapterTag,
          date: e.date,
          dateDisplay: e.dateDisplay,
          mood: e.mood,
          isSeed: false,
          content: e.lines.join('\n').replace(/\n*---\s*$/, '').trim(),
        }))
        .filter((e) => e.content.length > 0);

      if (finalized.length === 0) {
        showToast('Tidak ditemukan catatan yang dapat diimpor.');
        return;
      }

      state.book.entries = finalized;
      await persistBook();
      closeTocDrawer();
      state.currentPageIndex = 0;
      paginateAndRender();
      showToast(`Berhasil mengimpor ${finalized.length} catatan dari Markdown.`);
    } catch {
      showToast('Gagal membaca file Markdown.');
    }
  }

  /* ------------------------------------------------------------------------
     Full JSON Backup & Restore (Laptop <-> Android Sync)
     ------------------------------------------------------------------------ */

  function exportFullBackupJson() {
    ensureBookHeirloomFields(state.book);
    const payload = {
      format: 'diary-2026-backup',
      version: 2,
      exportedAt: new Date().toISOString(),
      book: state.book,
      prefs: {
        theme: state.theme,
        fontSize: state.fontSize,
        soundEnabled: state.soundEnabled,
        atmosphereEnabled: state.atmosphereEnabled,
        localSlotOverrides: state.localSlotOverrides,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diary-2026-backup-${todayIsoLocal()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Backup lengkap (.json) berhasil diunduh.');
  }

  async function importFullBackupJson(file) {
    if (!file) return;
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw);
      const bookObj =
        parsed && parsed.book && Array.isArray(parsed.book.entries)
          ? parsed.book
          : parsed && Array.isArray(parsed.entries)
          ? parsed
          : null;

      if (!bookObj || !bookObj.entries.length) {
        showToast('File JSON tidak berisi data bab Diary 2026 yang valid.');
        return;
      }

      state.book = ensureBookHeirloomFields(bookObj);

      if (parsed && parsed.prefs && typeof parsed.prefs === 'object') {
        if (THEME_PRESETS.some((t) => t.id === parsed.prefs.theme)) {
          state.theme = parsed.prefs.theme;
        }
        if (FONT_SIZES.includes(parsed.prefs.fontSize)) {
          state.fontSize = parsed.prefs.fontSize;
        }
        if (typeof parsed.prefs.atmosphereEnabled === 'boolean') {
          state.atmosphereEnabled = parsed.prefs.atmosphereEnabled;
        }
        if (
          parsed.prefs.localSlotOverrides &&
          typeof parsed.prefs.localSlotOverrides === 'object'
        ) {
          state.localSlotOverrides = parsed.prefs.localSlotOverrides;
        }
        applyPreferences();
        savePreferences();
      }

      await persistBook();
      closePrivacyModal();
      paginateAndRender();
      showToast(
        `Backup dipulihkan (${state.book.entries.length} bab, sketsa & kapsul waktu).`
      );
    } catch {
      showToast('Gagal membaca file backup JSON. Pastikan formatnya valid.');
    }
  }

  /* ------------------------------------------------------------------------
     Shareable Heirloom Quote / Poem / Postcard PNG Exporter (Canvas 2D)
     ------------------------------------------------------------------------ */

  function wrapCanvasParagraphs(ctx, text, maxWidth) {
    const paragraphs = String(text || '').replace(/\r\n/g, '\n').split('\n');
    const lines = [];
    for (const para of paragraphs) {
      const trimmed = para.trim();
      if (!trimmed) {
        lines.push('');
        continue;
      }
      const words = trimmed.split(/\s+/);
      let cur = '';
      for (const word of words) {
        const test = cur ? `${cur} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && cur) {
          lines.push(cur);
          cur = word;
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
    }
    return lines;
  }

  function exportHeirloomCardPng({
    kicker = 'DIARY 2026',
    title = '',
    body = '',
    footer = '— Riski',
    filename = 'kutipan-diary-2026.png',
    variant = 'quote',
  }) {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      showToast('Browser tidak mendukung pembuatan kartu gambar.');
      return;
    }

    // 1. Warm parchment background gradient
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    if (variant === 'poem') {
      bg.addColorStop(0, '#f8efe2');
      bg.addColorStop(0.5, '#f6eee0');
      bg.addColorStop(1, '#ece0cb');
    } else if (variant === 'postcard') {
      bg.addColorStop(0, '#fbf6ec');
      bg.addColorStop(1, '#efe4d0');
    } else {
      bg.addColorStop(0, '#faf5ea');
      bg.addColorStop(1, '#eee2cc');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle sunset wash for poem card
    if (variant === 'poem') {
      const glow = ctx.createRadialGradient(W * 0.5, 190, 20, W * 0.5, 220, 620);
      glow.addColorStop(0, 'rgba(218, 146, 86, 0.22)');
      glow.addColorStop(1, 'rgba(218, 146, 86, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
    }

    // Subtle tactile parchment paper speckles
    ctx.fillStyle = 'rgba(108, 84, 58, 0.045)';
    for (let i = 0; i < 620; i += 1) {
      const sx = ((i * 197 + 43) % W);
      const sy = ((i * 353 + 91) % H);
      ctx.fillRect(sx, sy, 2, 2);
    }

    // 2. Double antique gold-bronze border frame
    ctx.strokeStyle = 'rgba(154, 121, 78, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(54, 54, W - 108, H - 108);

    ctx.strokeStyle = 'rgba(154, 121, 78, 0.30)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(72, 72, W - 144, H - 144);

    // Corner diamonds
    ctx.fillStyle = '#9a794e';
    [
      [92, 92],
      [W - 92, 92],
      [92, H - 92],
      [W - 92, H - 92],
    ].forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 6);
      ctx.lineTo(cx + 6, cy);
      ctx.lineTo(cx, cy + 6);
      ctx.lineTo(cx - 6, cy);
      ctx.closePath();
      ctx.fill();
    });

    // Optional postcard stamp seal
    if (variant === 'postcard') {
      ctx.save();
      ctx.strokeStyle = 'rgba(156, 67, 56, 0.52)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(W - 165, 165, 48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(W - 165, 165, 39, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(156, 67, 56, 0.72)';
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('POS', W - 165, 160);
      ctx.fillText('2026', W - 165, 182);
      ctx.restore();
    }

    const padX = 128;
    const maxTextW = W - padX * 2;

    // 3. Kicker & optional title
    ctx.textAlign = variant === 'poem' ? 'center' : 'center';
    ctx.fillStyle = '#8b6442';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    let curY = variant === 'poem' ? 148 : 220;
    ctx.fillText(String(kicker).toUpperCase(), W / 2, curY);
    curY += 34;

    if (title) {
      ctx.fillStyle = '#241b14';
      ctx.font = variant === 'poem' ? '600 44px Georgia, serif' : '600 48px Georgia, serif';
      const titleLines = wrapCanvasParagraphs(ctx, title, maxTextW);
      curY += 24;
      for (const tl of titleLines) {
        ctx.fillText(tl, W / 2, curY);
        curY += 54;
      }
      // Small ornament line under title
      ctx.strokeStyle = 'rgba(154, 121, 78, 0.52)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 70, curY - 12);
      ctx.lineTo(W / 2 + 70, curY - 12);
      ctx.stroke();
      curY += 28;
    } else {
      // Opening decorative quote mark for quote cards
      ctx.fillStyle = 'rgba(154, 121, 78, 0.36)';
      ctx.font = 'italic 112px Georgia, serif';
      ctx.fillText('“', W / 2, curY + 72);
      curY += 98;
    }

    // 4. Body text with dynamic fit
    const bottomReserve = 210;
    const availableH = H - bottomReserve - curY;
    let fontSize = variant === 'poem' ? 22 : 40;
    const minFont = variant === 'poem' ? 12 : 26;
    let lines = [];
    let lineH = fontSize * 1.48;

    while (fontSize >= minFont) {
      ctx.font =
        variant === 'poem'
          ? `italic ${fontSize}px Georgia, serif`
          : `italic ${fontSize}px Georgia, serif`;
      lines = wrapCanvasParagraphs(ctx, body, maxTextW);
      lineH = Math.round(fontSize * (variant === 'poem' ? 1.34 : 1.52));
      const totalH = lines.reduce(
        (acc, l) => acc + (l === '' ? Math.round(lineH * 0.56) : lineH),
        0
      );
      if (totalH <= availableH) break;
      fontSize -= 2;
    }

    const totalBodyH = lines.reduce(
      (acc, l) => acc + (l === '' ? Math.round(lineH * 0.56) : lineH),
      0
    );
    let textY =
      variant === 'poem'
        ? curY + Math.max(0, (availableH - totalBodyH) * 0.32)
        : curY + Math.max(0, (availableH - totalBodyH) * 0.44);

    ctx.fillStyle = '#251c15';
    ctx.textAlign = variant === 'poem' ? 'left' : 'center';
    const textX = variant === 'poem' ? padX : W / 2;

    for (const line of lines) {
      if (line === '') {
        textY += Math.round(lineH * 0.56);
      } else {
        ctx.fillText(line, textX, textY);
        textY += lineH;
      }
    }

    // 5. Attribution & Heirloom footer
    const footRuleY = H - 186;
    ctx.strokeStyle = 'rgba(154, 121, 78, 0.38)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 120, footRuleY);
    ctx.lineTo(W / 2 + 120, footRuleY);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#5c4632';
    ctx.font = '600 25px Georgia, serif';
    if (footer) {
      ctx.fillText(footer, W / 2, footRuleY + 46);
    }

    ctx.fillStyle = 'rgba(116, 94, 70, 0.72)';
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('DIARY 2026 · EDISI MEMOAR PRIBADI', W / 2, H - 96);

    const downloadDataUrl = (dataUrl) => {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(`Kartu disimpan sebagai ${filename}`);
    };

    try {
      if (canvas.toBlob) {
        canvas.toBlob((blob) => {
          if (!blob) {
            downloadDataUrl(canvas.toDataURL('image/png'));
            return;
          }
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 5000);
          showToast(`Kartu disimpan sebagai ${filename}`);
        }, 'image/png');
      } else {
        downloadDataUrl(canvas.toDataURL('image/png'));
      }
    } catch {
      showToast('Gagal menyimpan kartu gambar.');
    }
  }

  function handleCardExportTrigger(btn) {
    if (!btn) return;
    const mode = btn.getAttribute('data-export-card');
    if (mode === 'poem') {
      exportHeirloomCardPng({
        kicker: EPILOGUE_POEM.kicker,
        title: EPILOGUE_POEM.title,
        body: EPILOGUE_POEM.stanzas.join('\n\n'),
        footer: EPILOGUE_POEM.signature,
        filename: 'puisi-penutup-diary-2026.png',
        variant: 'poem',
      });
      return;
    }
    if (mode === 'author-quotes') {
      const unifiedText = `“${AUTHOR_QUOTES_COLLECTION.paragraphs.join('\n\n')}”`;
      exportHeirloomCardPng({
        kicker: AUTHOR_QUOTES_COLLECTION.kicker,
        title: AUTHOR_QUOTES_COLLECTION.title,
        body: unifiedText,
        footer: AUTHOR_QUOTES_COLLECTION.signature,
        filename: 'quotes-riski-diary-2026.png',
        variant: 'poem',
      });
      return;
    }
    const quote = btn.getAttribute('data-card-quote') || '';
    const cite = btn.getAttribute('data-card-cite') || '— Diary 2026';
    const kicker = btn.getAttribute('data-card-kicker') || 'KUTIPAN · DIARY 2026';
    if (!quote) return;
    exportHeirloomCardPng({
      kicker,
      title: '',
      body: `“${quote}”`,
      footer: cite,
      filename: 'kutipan-diary-2026.png',
      variant: 'quote',
    });
  }

  function registerPwaServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && !isLocalNodeHost()) return;
    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {});
      })
      .catch(() => {});
    if (hadController) {
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloaded || isTypingInFormControl()) return;
        reloaded = true;
        window.location.reload();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Event Bindings (Live Pointer Drag Curl, Click-to-Turn, Corner Peel)
     ------------------------------------------------------------------------ */

  function hasTextSelection() {
    const sel = window.getSelection ? window.getSelection().toString() : '';
    return sel.trim().length > 0;
  }

  function bindSpreadPointerCurl() {
    let drag = null;

    const resetDrag = () => {
      drag = null;
      el.bookSpread.classList.remove('is-dragging');
    };

    el.bookSpread.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !state.isOpen || state.isFlipping) return;
      if (
        e.target.closest(
          'button, a, input, textarea, select, label, form, [data-lightbox-src], [data-export-card], [data-launch-recap], [data-jump-entry], .diary-sketch, .diary-polaroid, .gallery-thumb, .mood-arc-node, .timeline-node, .time-capsule-card, .reply-card, .blank-endpaper, .page-body.is-form-page, .toc-page-item, .page-edit-link, .quote-export-btn, .recap-page-btn'
        )
      ) {
        return;
      }

      const rect = el.bookSpread.getBoundingClientRect();
      const desktop = isDesktopSpread();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const H = rect.height;
      const W = desktop ? rect.width / 2 : rect.width;
      const step = desktop ? 2 : 1;

      const targetNext =
        state.currentPageIndex + step < state.pages.length
          ? state.currentPageIndex + step
          : null;
      let targetPrev = null;
      if (state.currentPageIndex - step >= 0) {
        targetPrev = state.currentPageIndex - step;
      } else if (state.currentPageIndex > 0) {
        targetPrev = 0;
      }

      let tapDirection = null;
      if (desktop) {
        tapDirection = relX >= W ? 'next' : 'prev';
      } else if (relX < W * 0.22) {
        tapDirection = 'prev';
      } else if (relX > W * 0.78) {
        tapDirection = 'next';
      }

      drag = {
        pointerId: e.pointerId,
        startClientX: e.clientX,
        startClientY: e.clientY,
        relX,
        relY,
        cy: relY < H * 0.42 ? 0 : H,
        direction: tapDirection || 'next',
        tapDirection,
        targetIdx: tapDirection === 'prev' ? targetPrev : targetNext,
        targetNext,
        targetPrev,
        desktop,
        rect,
        W,
        H,
        active: false,
        aborted: false,
        session: null,
        lastPx: W,
        lastPy: relY < H * 0.42 ? 0 : H,
        lastProgress: 0,
        lastX: e.clientX,
        lastTime: performance.now(),
        vx: 0,
      };
    });

    el.bookSpread.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.pointerId || drag.aborted) return;

      const dx = e.clientX - drag.startClientX;
      const dy = e.clientY - drag.startClientY;

      if (!drag.active) {
        const dist = Math.hypot(dx, dy);
        if (dist < 8) return;

        // Abort curl if user intends a vertical scroll gesture
        if (Math.abs(dy) > Math.abs(dx) * 1.35) {
          drag.aborted = true;
          return;
        }

        if (prefersReducedMotion()) {
          drag.aborted = true;
          return;
        }

        // On mobile portrait, swipe left anywhere -> next page; swipe right anywhere -> prev page
        const resolvedDir = drag.desktop
          ? drag.relX >= drag.W
            ? 'next'
            : 'prev'
          : dx < 0
          ? 'next'
          : 'prev';
        const resolvedTarget =
          resolvedDir === 'next' ? drag.targetNext : drag.targetPrev;
        if (resolvedTarget === null) {
          drag.aborted = true;
          return;
        }

        drag.direction = resolvedDir;
        drag.targetIdx = resolvedTarget;
        drag.lastPx = resolvedDir === 'next' ? drag.W : 0;
        drag.active = true;
        state.isFlipping = true;
        el.bookSpread.classList.add('is-dragging');
        if (window.getSelection) {
          try {
            window.getSelection().removeAllRanges();
          } catch {}
        }
        try {
          el.bookSpread.setPointerCapture(e.pointerId);
        } catch {}

        playPaperTurnSound();
        drag.session = beginCurlSession(drag.targetIdx, drag.direction, drag.cy);
      }

      const now = performance.now();
      const dt = Math.max(1, now - drag.lastTime);
      drag.vx = (e.clientX - drag.lastX) / dt;
      drag.lastX = e.clientX;
      drag.lastTime = now;

      let rawPx;
      if (drag.desktop && drag.direction === 'next') {
        rawPx = e.clientX - drag.rect.left - drag.W;
      } else if (!drag.desktop && drag.direction === 'next') {
        rawPx = drag.W + 2 * (e.clientX - drag.startClientX);
      } else if (!drag.desktop && drag.direction === 'prev') {
        rawPx = 2 * (e.clientX - drag.startClientX);
      } else {
        rawPx = e.clientX - drag.rect.left;
      }
      const rawPy = e.clientY - drag.rect.top;

      drag.pendingRawPx = rawPx;
      drag.pendingRawPy = rawPy;
      if (!drag.moveRaf) {
        const dRef = drag;
        dRef.moveRaf = requestAnimationFrame(() => {
          dRef.moveRaf = null;
          if (!dRef.active || !dRef.session || drag !== dRef) return;
          const res = updateCurlFrame(dRef.session, dRef.pendingRawPx, dRef.pendingRawPy);
          dRef.lastPx = res.px;
          dRef.lastPy = res.py;
          dRef.lastProgress = res.progress;
        });
      }
    });

    const finishPointerDrag = (e, cancelled) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const d = drag;
      if (d.moveRaf) {
        cancelAnimationFrame(d.moveRaf);
        d.moveRaf = null;
      }
      resetDrag();

      if (d.aborted) return;

      if (!d.active) {
        if (
          !cancelled &&
          !hasTextSelection() &&
          d.tapDirection &&
          d.targetIdx !== null
        ) {
          animateCurvedTurn(d.targetIdx, d.tapDirection, d.cy === 0);
        }
        return;
      }

      try {
        el.bookSpread.releasePointerCapture(e.pointerId);
      } catch {}

      const flickComplete =
        d.direction === 'next' ? d.vx < -0.32 : d.vx > 0.32;
      const shouldComplete = !cancelled && (d.lastProgress > 0.26 || flickComplete);

      animateCurvedTurn(d.targetIdx, d.direction, d.cy === 0, {
        session: d.session,
        px: d.lastPx,
        py: d.lastPy,
        cy: d.cy,
        cancel: !shouldComplete,
      });
    };

    el.bookSpread.addEventListener('pointerup', (e) => finishPointerDrag(e, false));
    el.bookSpread.addEventListener('pointercancel', (e) => finishPointerDrag(e, true));
  }

  function bindEvents() {
    // Cover open interactions
    el.coverBookCard.addEventListener('click', () => openBook(0, true));
    el.coverBookCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openBook(0, true);
      }
    });

    let coverTiltRaf = null;
    let coverTiltTarget = { x: 0, y: 0, sx: 34, sy: 26 };
    const applyCoverTilt = () => {
      coverTiltRaf = null;
      if (state.isOpen || state.isCoverAnimating) {
        el.coverBookCard.classList.remove('is-tilting');
        return;
      }
      el.coverBookCard.style.setProperty('--tilt-x', `${coverTiltTarget.x.toFixed(2)}deg`);
      el.coverBookCard.style.setProperty('--tilt-y', `${coverTiltTarget.y.toFixed(2)}deg`);
      el.coverBookCard.style.setProperty('--shine-x', `${coverTiltTarget.sx.toFixed(1)}%`);
      el.coverBookCard.style.setProperty('--shine-y', `${coverTiltTarget.sy.toFixed(1)}%`);
    };

    el.coverBookCard.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || state.isOpen || state.isCoverAnimating || prefersReducedMotion()) {
        return;
      }
      const rect = el.coverBookCard.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      coverTiltTarget = {
        x: (0.5 - ny) * 3.4,
        y: (nx - 0.5) * 4.2,
        sx: nx * 100,
        sy: ny * 100,
      };
      el.coverBookCard.classList.add('is-tilting');
      if (!coverTiltRaf) {
        coverTiltRaf = requestAnimationFrame(applyCoverTilt);
      }
    });

    el.coverBookCard.addEventListener('pointerleave', () => {
      if (coverTiltRaf) {
        cancelAnimationFrame(coverTiltRaf);
        coverTiltRaf = null;
      }
      el.coverBookCard.classList.remove('is-tilting');
      el.coverBookCard.style.setProperty('--tilt-x', '0deg');
      el.coverBookCard.style.setProperty('--tilt-y', '0deg');
      el.coverBookCard.style.setProperty('--shine-x', '34%');
      el.coverBookCard.style.setProperty('--shine-y', '26%');
    });

    el.btnOpenBook.addEventListener('click', () => openBook(0, true));
    if (el.btnResumeReading) {
      el.btnResumeReading.addEventListener('click', () => {
        const target = Math.max(
          0,
          Math.min(state.lastReadPageIndex || 0, Math.max(0, state.pages.length - 1))
        );
        openBook(target, true);
      });
    }
    el.btnCoverWrite.addEventListener('click', () => openEditorModal(null));
    if (el.btnCoverRecap) {
      el.btnCoverRecap.addEventListener('click', () =>
        openRecapCinema({ fromBookClose: false, autoplay: true })
      );
    }
    if (el.btnRecapCinema) {
      el.btnRecapCinema.addEventListener('click', () =>
        openRecapCinema({ fromBookClose: false, autoplay: true })
      );
    }
    if (el.btnCloseRecap) {
      el.btnCloseRecap.addEventListener('click', closeRecapCinema);
    }
    if (el.btnRecapBack) {
      el.btnRecapBack.addEventListener('click', closeRecapCinema);
    }
    if (el.recapCinemaOverlay) {
      el.recapCinemaOverlay.addEventListener('click', (e) => {
        if (e.target === el.recapCinemaOverlay) closeRecapCinema();
      });
    }
    if (el.btnRecapStart && el.recapVideo) {
      el.btnRecapStart.addEventListener('click', () => {
        if (el.recapVideo.ended) el.recapVideo.currentTime = 0;
        const p = el.recapVideo.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (el.recapPlayOverlay) el.recapPlayOverlay.classList.add('is-hidden');
          }).catch(() => {});
        } else if (el.recapPlayOverlay) {
          el.recapPlayOverlay.classList.add('is-hidden');
        }
      });
    }
    if (el.recapVideo) {
      el.recapVideo.addEventListener('play', () => {
        if (el.recapPlayOverlay) el.recapPlayOverlay.classList.add('is-hidden');
        if (state.localPlaying) pauseLocalMp3({ userInitiated: true });
        if (state.ambientPlaying) stopAmbientMusic();
      });
      el.recapVideo.addEventListener('timeupdate', syncRecapActiveChapter);
      el.recapVideo.addEventListener('ended', () => {
        if (el.recapOverlayNote) {
          el.recapOverlayNote.textContent =
            'Terima kasih telah menyimak seluruh perjalanan 2026 sampai detik terakhir.';
        }
        if (el.btnRecapStart) {
          const sp = el.btnRecapStart.querySelector('span');
          if (sp) sp.textContent = 'Putar Ulang Film Recap 2026';
        }
        if (el.recapPlayOverlay) el.recapPlayOverlay.classList.remove('is-hidden');
      });
    }
    if (el.recapChapters && el.recapVideo) {
      el.recapChapters.addEventListener('click', (e) => {
        const chip = e.target.closest('.recap-chip[data-recap-sec]');
        if (!chip) return;
        const targetSec = Number(chip.getAttribute('data-recap-sec')) || 0;
        el.recapVideo.currentTime = targetSec;
        syncRecapActiveChapter();
        const p = el.recapVideo.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (el.recapPlayOverlay) el.recapPlayOverlay.classList.add('is-hidden');
          }).catch(() => {});
        }
      });
    }

    el.btnCoverToggle.addEventListener('click', () => {
      if (state.isOpen) closeToCover();
      else openBook(0, true);
    });

    el.btnPrevPage.addEventListener('click', flipPrev);
    el.btnNextPage.addEventListener('click', flipNext);

    bindSpreadPointerCurl();

    // Dog-ear corner curl response near outer bottom edge
    el.pageRight.addEventListener('mousemove', (e) => {
      if (!el.pageRight.classList.contains('is-clickable') || state.isFlipping) {
        el.pageRight.classList.remove('is-peel-hover');
        return;
      }
      const rect = el.pageRight.getBoundingClientRect();
      const nearRightBottom =
        e.clientX > rect.right - 120 && e.clientY > rect.bottom - 120;
      el.pageRight.classList.toggle('is-peel-hover', nearRightBottom);
    });
    el.pageRight.addEventListener('mouseleave', () => {
      el.pageRight.classList.remove('is-peel-hover');
    });

    el.pageLeft.addEventListener('mousemove', (e) => {
      if (!el.pageLeft.classList.contains('is-clickable') || state.isFlipping) {
        el.pageLeft.classList.remove('is-peel-hover');
        return;
      }
      const rect = el.pageLeft.getBoundingClientRect();
      const nearLeftBottom =
        e.clientX < rect.left + 120 && e.clientY > rect.bottom - 120;
      el.pageLeft.classList.toggle('is-peel-hover', nearLeftBottom);
    });
    el.pageLeft.addEventListener('mouseleave', () => {
      el.pageLeft.classList.remove('is-peel-hover');
    });

    // TOC Drawer
    el.btnToc.addEventListener('click', openTocDrawer);
    el.btnCloseToc.addEventListener('click', closeTocDrawer);
    el.tocBackdrop.addEventListener('click', closeTocDrawer);
    el.tocSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderTocDrawer();
    });

    // Toolbar preferences
    el.btnFontDec.addEventListener('click', () => {
      const idx = FONT_SIZES.indexOf(state.fontSize);
      if (idx > 0) {
        state.fontSize = FONT_SIZES[idx - 1];
        applyPreferences();
        savePreferences();
        paginateAndRender({ preserveEntry: true });
      }
    });

    el.btnFontInc.addEventListener('click', () => {
      const idx = FONT_SIZES.indexOf(state.fontSize);
      if (idx < FONT_SIZES.length - 1) {
        state.fontSize = FONT_SIZES[idx + 1];
        applyPreferences();
        savePreferences();
        paginateAndRender({ preserveEntry: true });
      }
    });

    el.btnSound.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      applyPreferences();
      savePreferences();
      if (state.soundEnabled) playPaperTurnSound();
    });

    // Music companion controls
    el.btnMusic.addEventListener('click', toggleMusicPanel);
    el.btnCloseMusic.addEventListener('click', closeMusicPanel);
    if (el.sleepTimerSelect) {
      el.sleepTimerSelect.addEventListener('change', (e) => {
        setSleepTimer(e.target.value);
      });
    }
    if (el.btnMiniPlay) {
      el.btnMiniPlay.addEventListener('click', () => {
        if (state.localPlaying) {
          pauseLocalMp3({ userInitiated: true });
        } else if (state.ambientPlaying) {
          stopAmbientMusic();
        } else if (state.musicTab === 'local' && state.localTracks.length > 0) {
          toggleLocalPlay();
        } else {
          toggleAmbientMusic();
        }
      });
    }
    if (el.btnMiniNext) {
      el.btnMiniNext.addEventListener('click', playNextLocalTrack);
    }
    if (el.btnMiniExpand) {
      el.btnMiniExpand.addEventListener('click', openMusicPanel);
    }
    el.tabMusicAmbient.addEventListener('click', () => switchMusicTab('ambient'));
    el.tabMusicLocal.addEventListener('click', () => switchMusicTab('local'));
    el.tabMusicEmbed.addEventListener('click', () => switchMusicTab('embed'));
    el.btnAmbientToggle.addEventListener('click', toggleAmbientMusic);
    el.btnRainToggle.addEventListener('click', toggleRainLayer);

    el.localMp3Input.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        state.localUserPaused = false;
        state.localServerBlocked = false;
        state.localErrorToastShown = false;
        loadLocalTracksFromFiles(e.target.files);
        if (state.isOpen) {
          syncLocalMp3ForPageIndex(state.currentPageIndex, { isBookOpen: true });
        }
      }
      e.target.value = '';
    });
    el.btnScanMusicFolder.addEventListener('click', () => {
      state.localServerBlocked = false;
      state.localErrorToastShown = false;
      scanServerMusicFolder({ quiet: false });
    });
    if (el.btnLocalPrev) {
      el.btnLocalPrev.addEventListener('click', playPrevLocalTrack);
    }
    el.btnLocalPlay.addEventListener('click', toggleLocalPlay);
    el.btnLocalNext.addEventListener('click', playNextLocalTrack);
    if (el.btnLocalShuffle) {
      el.btnLocalShuffle.addEventListener('click', () => {
        state.localShuffle = !state.localShuffle;
        savePreferences();
        renderMusicPanelUI();
        showToast(
          state.localShuffle
            ? 'Mode Acak (Shuffle) aktif untuk koleksi lagu.'
            : 'Mode Acak (Shuffle) dimatikan.'
        );
      });
    }
    if (el.btnLocalRepeat) {
      el.btnLocalRepeat.addEventListener('click', () => {
        state.localRepeatOne = !state.localRepeatOne;
        savePreferences();
        renderMusicPanelUI();
        showToast(
          state.localRepeatOne
            ? 'Ulangi 1 lagu aktif.'
            : 'Ulangi 1 lagu dimatikan.'
        );
      });
    }
    if (el.localSearchInput) {
      el.localSearchInput.addEventListener('input', (e) => {
        state.localSearchQuery = e.target.value;
        renderLocalTrackList();
      });
    }

    el.localSeekBar.addEventListener('input', (e) => {
      if (!state.localDecks) return;
      const deck = state.localDecks[state.localActiveDeck];
      if (!deck || !Number.isFinite(deck.duration) || deck.duration <= 0) return;
      const pct = Math.max(0, Math.min(100, Number(e.target.value) || 0));
      deck.currentTime = (pct / 100) * deck.duration;
      updateLocalSeekBarUI(deck);
    });

    el.localMp3Volume.addEventListener('input', (e) => {
      const pct = Math.max(0, Math.min(100, Number(e.target.value) || 0));
      state.localMp3Volume = pct / 100;
      el.localMp3VolumeVal.textContent = `${pct}%`;
      if (state.localDecks && state.localPlaying) {
        cancelLocalCrossfade();
        const activeDeck = state.localDecks[state.localActiveDeck];
        const idleDeck = state.localDecks[1 - state.localActiveDeck];
        activeDeck.volume = state.localMp3Volume;
        if (!idleDeck.paused) {
          idleDeck.pause();
          idleDeck.currentTime = 0;
          idleDeck.volume = 0;
        }
      }
      savePreferences();
    });

    el.localAutoFollow.addEventListener('change', (e) => {
      state.localAutoFollow = Boolean(e.target.checked);
      savePreferences();
      if (state.localAutoFollow) {
        state.localUserPaused = false;
        state.localServerBlocked = false;
        syncLocalMp3ForPageIndex(state.currentPageIndex, { isBookOpen: state.isOpen });
      }
    });

    el.btnResetMp3Map.addEventListener('click', () => {
      state.localSlotOverrides = {};
      savePreferences();
      renderMusicPanelUI();
      if (state.localPlaying && state.localAutoFollow) {
        syncLocalMp3WithActiveChapter();
      }
      showToast('Pemetaan lagu dikembalikan ke filter otomatis.');
    });

    el.localSlotFilter.addEventListener('change', (e) => {
      state.localSlotFilter = e.target.value || 'current';
      renderLocalTrackList();
    });

    el.ambientVolume.addEventListener('input', (e) => {
      const pct = Math.max(0, Math.min(100, Number(e.target.value) || 0));
      state.ambientVolume = pct / 100;
      el.ambientVolumeVal.textContent = `${pct}%`;
      if (state.ambientEngine && state.ambientPlaying) {
        const now = state.ambientEngine.ctx.currentTime;
        state.ambientEngine.masterGain.gain.setTargetAtTime(
          Math.max(0.0001, state.ambientVolume * 0.52),
          now,
          0.08
        );
      }
      savePreferences();
    });

    el.musicAutoFollow.addEventListener('change', (e) => {
      state.ambientAutoFollow = Boolean(e.target.checked);
      savePreferences();
      if (state.ambientAutoFollow) {
        syncMusicWithActiveChapter();
      }
    });

    el.embedForm.noValidate = true;
    el.embedForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawUrl = el.embedUrlInput.value.trim();
      if (!rawUrl) {
        showToast('Tempel tautan lagu atau playlist Spotify/YouTube dulu.');
        return;
      }
      const ok = applyLoadedEmbed(rawUrl, '');
      if (!ok) {
        showToast('Tautan tidak dikenali. Gunakan link lagu/playlist Spotify atau YouTube.');
      }
    });

    el.btnClearEmbed.addEventListener('click', clearMusicEmbed);

    el.btnTheme.addEventListener('click', () => {
      const idx = THEME_PRESETS.findIndex((t) => t.id === state.theme);
      const nextPreset = THEME_PRESETS[(idx + 1) % THEME_PRESETS.length] || THEME_PRESETS[0];
      state.theme = nextPreset.id;
      applyPreferences();
      savePreferences();
      showToast(`Tema kertas: ${nextPreset.label}`);
    });

    if (el.btnAtmosphere) {
      el.btnAtmosphere.addEventListener('click', () => {
        state.atmosphereEnabled = !state.atmosphereEnabled;
        applyPreferences();
        savePreferences();
        showToast(
          state.atmosphereEnabled
            ? 'Atmosfer meja baca dinyalakan.'
            : 'Atmosfer meja baca dimatikan.'
        );
      });
    }

    if (el.btnPrivacy) {
      el.btnPrivacy.addEventListener('click', openPrivacyModal);
    }
    if (el.btnClosePrivacy) {
      el.btnClosePrivacy.addEventListener('click', closePrivacyModal);
    }
    if (el.privacyModal) {
      el.privacyModal.addEventListener('click', (e) => {
        if (e.target === el.privacyModal) closePrivacyModal();
      });
    }
    if (el.btnSavePin) {
      el.btnSavePin.addEventListener('click', () => {
        const pin = (el.pinSetupInput.value || '').trim();
        if (!/^\d{4,6}$/.test(pin)) {
          showToast('Masukkan PIN angka 4 hingga 6 digit.');
          return;
        }
        state.pinHash = hashPinSync(pin);
        state.coverUnlockedThisSession = true;
        savePreferences();
        updateCoverPadlockUI();
        el.pinSetupInput.value = '';
        showToast('Gembok PIN kuningan terpasang pada sampul.');
      });
    }
    if (el.btnRemovePin) {
      el.btnRemovePin.addEventListener('click', () => {
        state.pinHash = '';
        state.coverUnlockedThisSession = false;
        savePreferences();
        updateCoverPadlockUI();
        showToast('Gembok PIN sampul dilepas.');
      });
    }
    if (el.pinUnlockForm) {
      el.pinUnlockForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const entered = (el.pinUnlockInput.value || '').trim();
        if (hashPinSync(entered) !== state.pinHash) {
          el.pinUnlockError.classList.remove('is-hidden');
          el.pinUnlockInput.select();
          return;
        }
        state.coverUnlockedThisSession = true;
        el.pinUnlockOverlay.classList.add('is-hidden');
        updateCoverPadlockUI();
        const cb = state.pendingUnlockAction;
        state.pendingUnlockAction = null;
        if (typeof cb === 'function') cb();
      });
    }
    if (el.btnCancelPin) {
      el.btnCancelPin.addEventListener('click', () => {
        state.pendingUnlockAction = null;
        el.pinUnlockOverlay.classList.add('is-hidden');
      });
    }
    if (el.coverPadlock) {
      el.coverPadlock.addEventListener('click', (e) => {
        if (state.pinHash && state.coverUnlockedThisSession) {
          e.stopPropagation();
          state.coverUnlockedThisSession = false;
          updateCoverPadlockUI();
          showToast('Gembok sampul dikunci kembali.');
        }
      });
    }
    if (el.btnSaveGiftConfig) {
      el.btnSaveGiftConfig.addEventListener('click', async () => {
        ensureBookHeirloomFields(state.book);
        state.book.giftConfig.heading =
          el.giftHeadingInput.value.trim() ||
          'Untuk Kamu, Tokoh di Balik Halaman Oktober';
        state.book.giftConfig.greeting =
          el.giftGreetingInput.value.trim() ||
          'Buku kecil ini ditulis diam-diam sepanjang 2026.';
        if (el.giftWaInput) {
          const rawWa = el.giftWaInput.value.trim();
          const normWa = normalizeWhatsappNumber(rawWa);
          if (rawWa && !normWa) {
            showToast('Format nomor WA belum valid. Contoh: 081234567890 atau 6281234567890.');
            return;
          }
          state.book.giftConfig.whatsappNumber = normWa;
          el.giftWaInput.value = normWa;
        }
        await persistBook();
        showToast('Pengaturan Mode Hadiah & nomor WA tersimpan.');
      });
    }
    if (el.btnCopyGiftLink) {
      el.btnCopyGiftLink.addEventListener('click', async () => {
        ensureBookHeirloomFields(state.book);
        if (el.giftWaInput) {
          const rawWa = el.giftWaInput.value.trim();
          const normWa = normalizeWhatsappNumber(rawWa);
          if (rawWa && !normWa) {
            showToast('Periksa format nomor WhatsApp dulu (contoh: 081234567890).');
            return;
          }
          state.book.giftConfig.whatsappNumber = normWa;
          el.giftWaInput.value = normWa;
          await persistBook();
        }
        const giftLink = buildShareableGiftLink();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(giftLink);
          } else {
            const tmp = document.createElement('textarea');
            tmp.value = giftLink;
            tmp.setAttribute('readonly', '');
            tmp.style.position = 'fixed';
            tmp.style.left = '-9999px';
            tmp.style.top = '0';
            tmp.style.fontSize = '16px';
            document.body.appendChild(tmp);
            tmp.focus();
            tmp.select();
            try {
              tmp.setSelectionRange(0, giftLink.length);
            } catch {}
            document.execCommand('copy');
            tmp.remove();
          }
          showToast(
            state.book.giftConfig.whatsappNumber
              ? 'Link Mode Hadiah tersalin (terhubung langsung ke WA kamu).'
              : 'Link Mode Hadiah tersalin ke clipboard.'
          );
        } catch {
          showToast(giftLink);
        }
      });
    }
    if (el.btnReplyInbox) {
      el.btnReplyInbox.addEventListener('click', () => {
        ensureBookHeirloomFields(state.book);
        const unreadIdx = state.book.receivedReplies.findIndex((r) => !r.isRead);
        openReplyNotificationModal(unreadIdx >= 0 ? unreadIdx : 0, { isNewArrival: false });
      });
    }
    if (el.btnCloseReplyModal) {
      el.btnCloseReplyModal.addEventListener('click', closeReplyNotificationModal);
    }
    if (el.replyNotificationOverlay) {
      el.replyNotificationOverlay.addEventListener('click', (e) => {
        if (e.target === el.replyNotificationOverlay) closeReplyNotificationModal();
      });
    }
    if (el.btnReplyPrev) {
      el.btnReplyPrev.addEventListener('click', () => {
        if (state.replyModalIndex > 0) {
          state.replyModalIndex -= 1;
          renderReplyNotificationModal();
        }
      });
    }
    if (el.btnReplyNext) {
      el.btnReplyNext.addEventListener('click', () => {
        const maxIdx = Math.max(0, (state.book.receivedReplies || []).length - 1);
        if (state.replyModalIndex < maxIdx) {
          state.replyModalIndex += 1;
          renderReplyNotificationModal();
        }
      });
    }
    if (el.btnExportIncomingReply) {
      el.btnExportIncomingReply.addEventListener('click', () => {
        const list = state.book.receivedReplies || [];
        const item = list[state.replyModalIndex];
        if (!item) return;
        exportHeirloomCardPng({
          kicker: 'SURAT BALASAN MASUK · DIARY 2026',
          title: 'Untuk Riski',
          body: item.message || '',
          footer: `${item.senderName ? `— ${item.senderName}` : '— Pembaca Khusus'} · ${formatIndonesianDate(
            item.date || todayIsoLocal()
          )}`,
          filename: 'surat-balasan-diary-2026.png',
          variant: 'postcard',
        });
      });
    }
    if (el.btnAckReply) {
      el.btnAckReply.addEventListener('click', () => {
        closeReplyNotificationModal();
        jumpToSpecialPage('reader-reply');
      });
    }
    if (el.btnDeleteIncomingReply) {
      el.btnDeleteIncomingReply.addEventListener('click', async () => {
        const list = state.book.receivedReplies || [];
        if (!list.length) return;
        if (!state.replyDeleteArmed) {
          state.replyDeleteArmed = true;
          el.btnDeleteIncomingReply.textContent = 'Klik sekali lagi untuk menghapus surat ini';
          return;
        }
        list.splice(state.replyModalIndex, 1);
        state.replyDeleteArmed = false;
        await persistBook();
        updateReplyInboxBadge();
        paginateAndRender({ preserveKind: 'reader-reply' });
        if (!list.length) {
          closeReplyNotificationModal();
        } else {
          renderReplyNotificationModal();
        }
        showToast('Surat dihapus dari kotak masuk.');
      });
    }
    if (el.btnCloseReplyCompose) {
      el.btnCloseReplyCompose.addEventListener('click', closeReplyComposeModal);
    }
    if (el.replyComposeModal) {
      el.replyComposeModal.addEventListener('click', (e) => {
        if (e.target === el.replyComposeModal) closeReplyComposeModal();
      });
    }
    if (el.replyModalSenderInput) {
      el.replyModalSenderInput.addEventListener('input', (e) => {
        ensureBookHeirloomFields(state.book);
        state.book.readerReply.senderName = e.target.value;
        state.book.readerReply.updatedAt = todayIsoLocal();
        saveLocalBook();
      });
    }
    if (el.replyModalMsgInput) {
      el.replyModalMsgInput.addEventListener('input', (e) => {
        ensureBookHeirloomFields(state.book);
        state.book.readerReply.message = e.target.value;
        state.book.readerReply.updatedAt = todayIsoLocal();
        saveLocalBook();
      });
    }
    if (el.replyComposeForm) {
      el.replyComposeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const from = el.replyModalSenderInput ? el.replyModalSenderInput.value.trim() : '';
        const text = el.replyModalMsgInput ? el.replyModalMsgInput.value.trim() : '';
        sendReaderReplyViaWhatsApp({
          senderName: from,
          message: text,
          focusEl: el.replyModalMsgInput,
        });
      });
    }
    if (el.btnModalReplyPng) {
      el.btnModalReplyPng.addEventListener('click', () => {
        const from = el.replyModalSenderInput ? el.replyModalSenderInput.value.trim() : '';
        const text = el.replyModalMsgInput ? el.replyModalMsgInput.value.trim() : '';
        if (!text) {
          showToast('Tuliskan dulu sepatah kata sebelum menyimpan kartu pos.');
          return;
        }
        exportHeirloomCardPng({
          kicker: 'KARTU POS BALASAN · DIARY 2026',
          title: 'Untuk Riski',
          body: text,
          footer: from
            ? `— ${from} · ${formatIndonesianDate(todayIsoLocal())}`
            : `— Pembaca Khusus · ${formatIndonesianDate(todayIsoLocal())}`,
          filename: 'kartu-balasan-diary-2026.png',
          variant: 'postcard',
        });
      });
    }
    if (el.btnModalReplyCopy) {
      el.btnModalReplyCopy.addEventListener('click', () => {
        const from = el.replyModalSenderInput ? el.replyModalSenderInput.value.trim() : '';
        const text = el.replyModalMsgInput ? el.replyModalMsgInput.value.trim() : '';
        copyReaderReplyPayload({ senderName: from, message: text });
      });
    }
    if (el.btnToggleGiftMode) {
      el.btnToggleGiftMode.addEventListener('click', async () => {
        ensureBookHeirloomFields(state.book);
        if (el.giftHeadingInput && el.giftHeadingInput.value.trim()) {
          state.book.giftConfig.heading = el.giftHeadingInput.value.trim();
        }
        if (el.giftGreetingInput && el.giftGreetingInput.value.trim()) {
          state.book.giftConfig.greeting = el.giftGreetingInput.value.trim();
        }
        await persistBook();
        state.giftMode = !state.giftMode;
        savePreferences();
        closePrivacyModal();
        applyGiftModeUI({ showWelcome: state.giftMode });
        paginateAndRender({ preserveEntry: true });
      });
    }
    if (el.btnExitGift) {
      el.btnExitGift.addEventListener('click', () => {
        state.giftMode = false;
        state.giftUrlForced = false;
        savePreferences();
        applyGiftModeUI({ showWelcome: false });
        paginateAndRender({ preserveEntry: true });
        showToast('Kembali ke mode penulis penuh.');
      });
    }
    if (el.btnOpenGift) {
      el.btnOpenGift.addEventListener('click', () => {
        el.giftWelcomeOverlay.classList.add('is-hidden');
        if (!state.isOpen) openBook(0, true);
      });
    }
    if (el.btnBackupJson) {
      el.btnBackupJson.addEventListener('click', exportFullBackupJson);
    }
    if (el.importJsonInput) {
      el.importJsonInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) importFullBackupJson(file);
        e.target.value = '';
      });
    }
    if (el.btnLightboxJump) {
      el.btnLightboxJump.addEventListener('click', () => {
        const targetId = state.lightboxEntryId;
        closePhotoLightbox();
        if (targetId) jumpToEntry(targetId);
      });
    }
    if (el.btnPrintBook) {
      el.btnPrintBook.addEventListener('click', printFullBookPdf);
    }
    window.addEventListener('beforeprint', populatePrintBookRoot);

    el.btnExportMd.addEventListener('click', exportMarkdownFile);
    el.importMdInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importMarkdownFile(file);
      e.target.value = '';
    });

    el.btnResetSeed.addEventListener('click', async () => {
      if (!state.resetArmed) {
        state.resetArmed = true;
        el.btnResetSeed.textContent = 'Klik lagi untuk konfirmasi';
        return;
      }
      state.resetArmed = false;
      el.btnResetSeed.textContent = 'Pulihkan Asli';
      state.book = cloneData(seedBook);
      await persistBook();
      renderTocDrawer();
      state.currentPageIndex = 0;
      paginateAndRender();
      showToast('Isi e-book Diary 2026 asli telah dipulihkan.');
    });

    // Editor controls
    el.btnNewEntry.addEventListener('click', () => openEditorModal(null));
    el.btnCloseEditor.addEventListener('click', closeEditorModal);
    el.btnCancelEditor.addEventListener('click', closeEditorModal);
    el.btnInsertQuote.addEventListener('click', insertQuotePresetIntoEditor);
    el.btnInsertSketch.addEventListener('click', insertSketchPresetIntoEditor);
    el.btnInsertPhotoPreset.addEventListener('click', insertPhotoPresetIntoEditor);
    el.photoUploadInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handlePhotoUploadFile(file);
      e.target.value = '';
    });
    el.btnCloseLightbox.addEventListener('click', closePhotoLightbox);
    el.photoLightbox.addEventListener('click', (e) => {
      if (e.target === el.photoLightbox) closePhotoLightbox();
    });
    el.editorForm.addEventListener('submit', handleEditorSubmit);

    [el.inputTitle, el.inputDate, el.inputChapter, el.inputContent].forEach((input) => {
      input.addEventListener('input', () => {
        updateEditorWordCount();
        saveDraftIfNew();
      });
    });

    el.btnDeleteEntry.addEventListener('click', () => {
      el.btnDeleteEntry.classList.add('is-hidden');
      el.deleteConfirmStep.classList.remove('is-hidden');
    });
    el.btnCancelDelete.addEventListener('click', () => {
      el.deleteConfirmStep.classList.add('is-hidden');
      el.btnDeleteEntry.classList.remove('is-hidden');
    });
    el.btnConfirmDelete.addEventListener('click', handleDeleteEntry);

    // Keyboard navigation & shortcuts
    document.addEventListener('keydown', (e) => {
      const modalOpen = !el.editorModal.classList.contains('is-hidden');
      const drawerOpen = el.tocDrawer.classList.contains('is-open');
      const lightboxOpen = el.photoLightbox && !el.photoLightbox.classList.contains('is-hidden');
      const privacyOpen = el.privacyModal && !el.privacyModal.classList.contains('is-hidden');
      const pinOpen = el.pinUnlockOverlay && !el.pinUnlockOverlay.classList.contains('is-hidden');
      const replyModalOpen =
        el.replyNotificationOverlay &&
        !el.replyNotificationOverlay.classList.contains('is-hidden');
      const replyComposeOpen =
        el.replyComposeModal &&
        !el.replyComposeModal.classList.contains('is-hidden');

      const recapOpen =
        el.recapCinemaOverlay && !el.recapCinemaOverlay.classList.contains('is-hidden');

      if (e.key === 'Escape') {
        if (recapOpen) closeRecapCinema();
        else if (lightboxOpen) closePhotoLightbox();
        else if (replyComposeOpen) closeReplyComposeModal();
        else if (replyModalOpen) closeReplyNotificationModal();
        else if (pinOpen) el.btnCancelPin.click();
        else if (privacyOpen) closePrivacyModal();
        else if (modalOpen) closeEditorModal();
        else if (drawerOpen) closeTocDrawer();
        else if (state.musicPanelOpen) closeMusicPanel();
        return;
      }

      if (modalOpen && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        el.editorForm.requestSubmit();
        return;
      }

      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || modalOpen || drawerOpen) {
        return;
      }

      if (e.key === 'ArrowRight') {
        flipNext();
      } else if (e.key === 'ArrowLeft') {
        flipPrev();
      }
    });

    // Reflow pagination cleanly on resize and font load (never interrupt mobile keyboard typing!)
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (isTypingInFormControl()) return;
      const isCompactMobile = window.innerWidth <= 920;
      const widthUnchanged =
        state.lastPaginatedWidth > 0 &&
        Math.abs(window.innerWidth - state.lastPaginatedWidth) < 24;
      if (isCompactMobile && widthUnchanged) {
        return;
      }
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (isTypingInFormControl()) return;
        clearFlipAnimation();
        paginateAndRender({ preserveEntry: true });
      }, 180);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (isTypingInFormControl()) return;
        paginateAndRender({ preserveEntry: true });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function populatePrintBookRoot() {
    if (!el.printBookRoot) return;
    if (!state.pages.length) paginateBook();
    el.printBookRoot.innerHTML = '';

    const coverLeaf = document.createElement('article');
    coverLeaf.className = 'print-page print-cover-page';
    coverLeaf.innerHTML = `
      <p class="print-cover-kicker">${escapeHtml(state.book.edition || 'Edisi Memoar Pribadi')}</p>
      <h1 class="print-cover-title">${escapeHtml(state.book.bookTitle || 'DIARY 2026')}</h1>
      <p class="print-cover-sub">${escapeHtml(state.book.subtitle || '')}</p>
      <div class="print-cover-rule"></div>
      <p class="print-cover-author">Ditulis oleh ${escapeHtml(state.book.author || 'Riski')}</p>
    `;
    el.printBookRoot.appendChild(coverLeaf);

    state.pages.forEach((pageObj, index) => {
      const sheet = document.createElement('article');
      sheet.className = 'print-page';
      sheet.appendChild(buildLeafSnapshot(pageObj, index + 1));
      el.printBookRoot.appendChild(sheet);
    });
  }

  function printFullBookPdf() {
    populatePrintBookRoot();
    window.print();
  }

  function init() {
    loadPreferences();
    loadLocalBook();
    loadCatalogFallbackTracks();
    updateCoverPadlockUI();
    applyGiftModeUI({ showWelcome: state.giftMode });
    renderCoverStats();
    renderRibbonTabs();
    renderMusicPanelUI();
    if (state.embedUrl) {
      applyLoadedEmbed(state.embedUrl, state.embedLabel, { quiet: true });
    }
    bindEvents();
    requestAnimationFrame(() => {
      paginateBook();
      renderSpread();
      renderCoverResumeButton();
      updateReplyInboxBadge();
      syncAtmosphereWithSpread();
      syncDeskMoodBackdrop();
      startAtmosphereLoop();
      checkIncomingReplyFromUrl();
    });
    registerPwaServiceWorker();
    syncWithServerOnBoot();
    scanServerMusicFolder({ quiet: true });
  }

  init();
})();
