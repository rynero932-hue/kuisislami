import { Category } from './types';

const SAW = "ﷺ";
const SWT = "ﷻ";
const AS = "عليه السلام";
const RA = "رضي الله عنه";

export const CATEGORIES: Category[] = [
  {
    id: 'Sejarah',
    title: 'Sejarah Islam',
    description: `Kisah perjuangan Nabi Muhammad ${SAW} dan para sahabat.`,
    levels: [
      {
        id: 1,
        title: 'Kelahiran & Masa Kecil',
        description: `Mempelajari silsilah dan masa kecil Nabi Muhammad ${SAW}.`,
        difficulty: 'Mudah',
        icon: 'History',
        keyTakeaways: [
          `Nabi Muhammad ${SAW} lahir pada Tahun Gajah (570 M).`,
          "Beliau adalah putra dari Abdullah dan Aminah.",
          "Beliau diasuh oleh kakeknya Abdul Muthalib dan kemudian pamannya Abu Thalib.",
          "Beliau disusui oleh Halimah As-Sa'diyyah."
        ],
        questions: [
          {
            id: 1,
            question: `Tahun berapa Nabi Muhammad ${SAW} dilahirkan?`,
            options: ["570 M (Tahun Gajah)", "610 M", "622 M", "632 M"],
            correctAnswer: "570 M (Tahun Gajah)",
            explanation: `Nabi Muhammad ${SAW} lahir pada tanggal 12 Rabiul Awal tahun Gajah (570 M).`,
            hint: "Tahun ini dinamakan berdasarkan peristiwa penyerangan pasukan bergajah."
          },
          {
            id: 2,
            question: `Siapakah nama ibu Nabi Muhammad ${SAW}?`,
            options: ["Khadijah", "Aisyah", "Aminah", "Fathimah"],
            correctAnswer: "Aminah",
            explanation: `Ibu Nabi Muhammad ${SAW} bernama Aminah binti Wahab.`,
            hint: "Namanya berarti 'yang dapat dipercaya' atau 'aman'."
          },
          {
            id: 3,
            question: `Siapakah kakek Nabi Muhammad ${SAW} yang mengasuhnya setelah ibunya wafat?`,
            options: ["Abu Thalib", "Abdul Muthalib", "Abu Lahab", "Abbas"],
            correctAnswer: "Abdul Muthalib",
            explanation: `Setelah Aminah wafat, Nabi diasuh oleh kakeknya, Abdul Muthalib, selama dua tahun.`,
            hint: "Beliau adalah pemimpin Quraisy yang sangat disegani."
          },
          {
            id: 4,
            question: `Siapakah ayah Nabi Muhammad ${SAW}?`,
            options: ["Abdullah", "Abu Thalib", "Abdul Muthalib", "Hamzah"],
            correctAnswer: "Abdullah",
            explanation: `Ayah Nabi Muhammad ${SAW} bernama Abdullah bin Abdul Muthalib.`,
            hint: "Namanya berarti 'Hamba Allah'."
          },
          {
            id: 5,
            question: `Siapakah wanita yang menyusui Nabi Muhammad ${SAW} setelah ibunya?`,
            options: ["Halimah As-Sa'diyyah", "Ummu Aiman", "Tsuwaibah", "Fathimah binti Asad"],
            correctAnswer: "Halimah As-Sa'diyyah",
            explanation: `Halimah As-Sa'diyyah adalah ibu susuan Nabi yang mengasuhnya di perkampungan Bani Sa'ad.`,
            hint: "Berasal dari kabilah Bani Sa'ad."
          },
          {
            id: 6,
            question: `Di kota manakah Nabi Muhammad ${SAW} dilahirkan?`,
            options: ["Madinah", "Makkah", "Thaif", "Riyadh"],
            correctAnswer: "Makkah",
            explanation: `Nabi Muhammad ${SAW} dilahirkan di kota suci Makkah.`,
            hint: "Kota tempat berdirinya Ka'bah."
          },
          {
            id: 7,
            question: `Berapa usia Nabi Muhammad ${SAW} ketika kakeknya, Abdul Muthalib, wafat?`,
            options: ["6 tahun", "8 tahun", "10 tahun", "12 tahun"],
            correctAnswer: "8 tahun",
            explanation: `Kakek Nabi wafat saat Nabi berusia 8 tahun, kemudian beliau diasuh oleh pamannya, Abu Thalib.`,
            hint: "Dua tahun setelah ibunya wafat."
          }
        ]
      },
      {
        id: 2,
        title: 'Masa Kenabian & Wahyu',
        description: 'Mempelajari awal turunnya wahyu dan dakwah di Makkah.',
        difficulty: 'Sedang',
        icon: 'BookOpen',
        keyTakeaways: [
          "Wahyu pertama turun di Gua Hira (Al-Alaq 1-5).",
          "Khadijah RA adalah wanita pertama yang masuk Islam.",
          "Ali bin Abi Thalib RA adalah anak-anak pertama yang masuk Islam.",
          "Nabi diangkat menjadi Rasul pada usia 40 tahun."
        ],
        questions: [
          {
            id: 8,
            question: `Di manakah Nabi Muhammad ${SAW} menerima wahyu pertama?`,
            options: ["Gua Tsur", "Gua Hira", "Masjidil Haram", "Bukit Shafa"],
            correctAnswer: "Gua Hira",
            explanation: `Wahyu pertama turun di Gua Hira melalui Malaikat Jibril ${AS}.`,
            hint: "Terletak di Jabal Nur."
          },
          {
            id: 9,
            question: `Siapakah wanita pertama yang memeluk Islam?`,
            options: [`Khadijah ${RA}`, `Aisyah ${RA}`, `Fathimah ${RA}`, `Sumayyah ${RA}`],
            correctAnswer: `Khadijah ${RA}`,
            explanation: `Khadijah binti Khuwailid ${RA} adalah istri Nabi dan orang pertama yang beriman.`,
            hint: `Istri pertama Rasulullah ${SAW}.`
          },
          {
            id: 10,
            question: `Siapakah sahabat dari kalangan anak-anak yang pertama kali masuk Islam?`,
            options: [`Ali bin Abi Thalib ${RA}`, `Zaid bin Haritsah ${RA}`, `Abu Bakar ${RA}`, `Umar bin Khattab ${RA}`],
            correctAnswer: `Ali bin Abi Thalib ${RA}`,
            explanation: `Ali bin Abi Thalib ${RA} adalah sepupu Nabi yang masuk Islam sejak usia anak-anak.`,
            hint: "Sepupu sekaligus menantu Nabi."
          },
          {
            id: 11,
            question: `Apa wahyu pertama yang diturunkan kepada Nabi Muhammad ${SAW}?`,
            options: ["Al-Fatihah", "Al-Alaq 1-5", "Al-Baqarah", "Al-Ikhlas"],
            correctAnswer: "Al-Alaq 1-5",
            explanation: "Wahyu pertama adalah surat Al-Alaq ayat 1 sampai 5 yang diawali dengan kata 'Iqra' (Bacalah).",
            hint: "Surat yang diawali dengan perintah membaca."
          },
          {
            id: 12,
            question: `Siapakah sahabat dari kalangan pria dewasa yang pertama kali masuk Islam?`,
            options: [`Abu Bakar Ash-Shiddiq ${RA}`, `Umar bin Khattab ${RA}`, `Utsman bin Affan ${RA}`, `Ali bin Abi Thalib ${RA}`],
            correctAnswer: `Abu Bakar Ash-Shiddiq ${RA}`,
            explanation: `Abu Bakar Ash-Shiddiq ${RA} adalah sahabat dewasa pertama yang membenarkan risalah Nabi.`,
            hint: "Gelar beliau adalah Ash-Shiddiq."
          },
          {
            id: 13,
            question: `Berapa usia Nabi Muhammad ${SAW} saat diangkat menjadi Rasul?`,
            options: ["25 tahun", "35 tahun", "40 tahun", "45 tahun"],
            correctAnswer: "40 tahun",
            explanation: `Nabi Muhammad ${SAW} menerima wahyu pertama dan diangkat menjadi Rasul pada usia 40 tahun.`,
            hint: "Usia kematangan yang sering disebut dalam Al-Qur'an."
          },
          {
            id: 14,
            question: `Siapakah paman Nabi Muhammad ${SAW} yang sangat menentang dakwah Islam?`,
            options: ["Abu Thalib", "Hamzah", "Abbas", "Abu Lahab"],
            correctAnswer: "Abu Lahab",
            explanation: "Abu Lahab adalah paman Nabi yang sangat memusuhi dakwah Islam hingga namanya disebut dalam surat Al-Lahab.",
            hint: "Namanya berarti 'Bapak Api yang Berkobar'."
          }
        ]
      },
      {
        id: 3,
        title: 'Peristiwa Hijrah',
        description: 'Kisah perjalanan hijrah Nabi ke Madinah.',
        difficulty: 'Sedang',
        icon: 'MapPin',
        keyTakeaways: [
          "Hijrah dilakukan ke kota Yatsrib (Madinah).",
          "Abu Bakar RA menemani Nabi di Gua Tsur.",
          "Masjid Quba adalah masjid pertama yang dibangun.",
          "Penduduk Madinah yang menolong disebut kaum Anshar."
        ],
        questions: [
          {
            id: 22,
            question: `Ke kota manakah Nabi Muhammad ${SAW} berhijrah bersama para sahabat?`,
            options: ["Yatsrib (Madinah)", "Habasyah", "Thaif", "Mesir"],
            correctAnswer: "Yatsrib (Madinah)",
            explanation: `Nabi berhijrah ke Yatsrib yang kemudian namanya diubah menjadi Madinah Al-Munawwarah.`,
            hint: "Kota yang sebelumnya bernama Yatsrib."
          },
          {
            id: 23,
            question: `Siapakah sahabat yang menemani Nabi Muhammad ${SAW} di Gua Tsur saat hijrah?`,
            options: [`Abu Bakar ${RA}`, `Umar bin Khattab ${RA}`, `Utsman bin Affan ${RA}`, `Ali bin Abi Thalib ${RA}`],
            correctAnswer: `Abu Bakar ${RA}`,
            explanation: `Abu Bakar Ash-Shiddiq ${RA} menemani Nabi selama tiga hari di Gua Tsur.`,
            hint: "Sahabat terdekat Nabi."
          },
          {
            id: 24,
            question: `Siapakah yang tidur di tempat tidur Nabi Muhammad ${SAW} untuk mengelabui kaum Quraisy saat malam hijrah?`,
            options: [`Ali bin Abi Thalib ${RA}`, `Zaid bin Haritsah ${RA}`, `Abu Bakar ${RA}`, `Umar bin Khattab ${RA}`],
            correctAnswer: `Ali bin Abi Thalib ${RA}`,
            explanation: `Ali bin Abi Thalib ${RA} dengan berani menggantikan Nabi di tempat tidurnya.`,
            hint: "Pemuda pemberani dari kalangan keluarga Nabi."
          },
          {
            id: 25,
            question: `Apa nama masjid pertama yang dibangun Nabi Muhammad ${SAW} saat perjalanan hijrah?`,
            options: ["Masjid Nabawi", "Masjid Quba", "Masjidil Haram", "Masjid Al-Aqsa"],
            correctAnswer: "Masjid Quba",
            explanation: "Masjid Quba adalah masjid pertama yang dibangun Nabi sebelum sampai di pusat kota Madinah.",
            hint: "Terletak di pinggiran kota Madinah."
          },
          {
            id: 26,
            question: `Siapakah sebutan bagi penduduk Madinah yang menyambut dan menolong kaum Muhajirin?`,
            options: ["Anshar", "Quraisy", "Badui", "Hawariyun"],
            correctAnswer: "Anshar",
            explanation: "Kaum Anshar adalah penduduk Madinah yang menolong kaum Muhajirin (pendatang dari Makkah).",
            hint: "Namanya berarti 'Para Penolong'."
          },
          {
            id: 27,
            question: `Berapa lama Nabi Muhammad ${SAW} bersembunyi di Gua Tsur?`,
            options: ["1 hari", "3 hari", "7 hari", "10 hari"],
            correctAnswer: "3 hari",
            explanation: `Nabi dan Abu Bakar ${RA} bersembunyi di Gua Tsur selama 3 hari.`,
            hint: "Kurang dari seminggu."
          },
          {
            id: 28,
            question: `Siapakah yang membawakan makanan untuk Nabi Muhammad ${SAW} saat di Gua Tsur?`,
            options: [`Asma binti Abu Bakar ${RA}`, `Aisyah ${RA}`, `Fathimah ${RA}`, `Ummu Salamah ${RA}`],
            correctAnswer: `Asma binti Abu Bakar ${RA}`,
            explanation: `Asma binti Abu Bakar ${RA} mengantarkan makanan secara sembunyi-sembunyi ke Gua Tsur.`,
            hint: "Putri dari Abu Bakar Ash-Shiddiq."
          }
        ]
      },
      {
        id: 4,
        title: 'Khulafaur Rasyidin',
        description: 'Mengenal empat khalifah pengganti Rasulullah.',
        difficulty: 'Sedang',
        icon: 'Users',
        keyTakeaways: [
          "Abu Bakar Ash-Shiddiq adalah khalifah pertama.",
          "Umar bin Khattab dijuluki Al-Faruq.",
          "Utsman bin Affan berjasa membukukan Al-Qur'an.",
          "Ali bin Abi Thalib adalah khalifah keempat."
        ],
        questions: [
          {
            id: 64,
            question: `Siapakah Khalifah pertama yang memimpin umat Islam setelah wafatnya Rasulullah ${SAW}?`,
            options: [`Abu Bakar Ash-Shiddiq ${RA}`, `Umar bin Khattab ${RA}`, `Utsman bin Affan ${RA}`, `Ali bin Abi Thalib ${RA}`],
            correctAnswer: `Abu Bakar Ash-Shiddiq ${RA}`,
            explanation: `Abu Bakar Ash-Shiddiq ${RA} terpilih menjadi Khalifah pertama untuk menjaga persatuan umat Islam.`,
            hint: "Sahabat yang paling setia menemani Nabi saat hijrah."
          },
          {
            id: 65,
            question: `Siapakah Khalifah yang dijuluki 'Al-Faruq' yang berarti pembeda antara yang hak dan batil?`,
            options: [`Abu Bakar ${RA}`, `Umar bin Khattab ${RA}`, `Utsman bin Affan ${RA}`, `Ali bin Abi Thalib ${RA}`],
            correctAnswer: `Umar bin Khattab ${RA}`,
            explanation: `Umar bin Khattab ${RA} dijuluki Al-Faruq karena ketegasannya dalam membela kebenaran.`,
            hint: "Khalifah kedua yang sangat tegas dan adil."
          },
          {
            id: 66,
            question: `Khalifah manakah yang dikenal sangat dermawan dan berjasa mengumpulkan mushaf Al-Qur'an?`,
            options: [`Abu Bakar ${RA}`, `Umar bin Khattab ${RA}`, `Utsman bin Affan ${RA}`, `Ali bin Abi Thalib ${RA}`],
            correctAnswer: `Utsman bin Affan ${RA}`,
            explanation: `Utsman bin Affan ${RA} dikenal sebagai saudagar kaya yang dermawan dan membukukan Al-Qur'an secara resmi.`,
            hint: "Beliau dijuluki Dzun Nurain."
          },
          {
            id: 67,
            question: `Siapakah Khalifah keempat yang juga merupakan sepupu dan menantu Rasulullah ${SAW}?`,
            options: [`Abu Bakar ${RA}`, `Umar bin Khattab ${RA}`, `Utsman bin Affan ${RA}`, `Ali bin Abi Thalib ${RA}`],
            correctAnswer: `Ali bin Abi Thalib ${RA}`,
            explanation: `Ali bin Abi Thalib ${RA} adalah Khalifah terakhir dari Khulafaur Rasyidin yang dikenal sangat cerdas.`,
            hint: "Gerbangnya ilmu pengetahuan."
          },
          {
            id: 68,
            question: `Berapa lama masa kekhalifahan Abu Bakar Ash-Shiddiq ${RA}?`,
            options: ["2 tahun", "5 tahun", "10 tahun", "12 tahun"],
            correctAnswer: "2 tahun",
            explanation: `Abu Bakar Ash-Shiddiq ${RA} memimpin selama kurang lebih 2 tahun sebelum wafat.`,
            hint: "Masa kepemimpinan yang singkat namun sangat krusial."
          },
          {
            id: 69,
            question: `Pada masa Khalifah siapakah Baitul Maqdis (Yerusalem) berhasil dibebaskan?`,
            options: [`Abu Bakar ${RA}`, `Umar bin Khattab ${RA}`, `Utsman bin Affan ${RA}`, `Ali bin Abi Thalib ${RA}`],
            correctAnswer: `Umar bin Khattab ${RA}`,
            explanation: `Umar bin Khattab ${RA} menerima kunci kota Yerusalem secara langsung dari Uskup Sophronius.`,
            hint: "Khalifah yang melakukan banyak ekspansi wilayah Islam."
          },
          {
            id: 70,
            question: `Apa gelar yang diberikan kepada Utsman bin Affan ${RA} karena menikahi dua putri Rasulullah ${SAW}?`,
            options: ["Al-Amin", "As-Siddiq", "Dzun Nurain", "Saifullah"],
            correctAnswer: "Dzun Nurain",
            explanation: "Dzun Nurain berarti 'Pemilik Dua Cahaya', karena beliau menikahi Ruqayyah dan Ummu Kultsum.",
            hint: "Berarti pemilik dua cahaya."
          }
        ]
      },
      {
        id: 5,
        title: 'Perjuangan & Kemenangan',
        description: 'Mempelajari perang-perang besar dan Fathu Makkah.',
        difficulty: 'Sulit',
        icon: 'ShieldCheck',
        keyTakeaways: [
          "Perang Badar (2 H): 313 Muslim vs 1000 Quraisy, dipimpin Nabi ﷺ vs Abu Jahl.",
          "Perang Uhud (3 H): 700 Muslim vs 3000 Quraisy, dipimpin Nabi ﷺ vs Abu Sufyan.",
          "Perang Khandaq (5 H): 3000 Muslim vs 10.000 Ahzab, strategi parit Salman Al-Farisi.",
          "Fathu Makkah (8 H): 10.000 Muslim membebaskan Makkah tanpa pertumpahan darah."
        ],
        questions: [
          {
            id: 71,
            question: "Apa nama perang besar pertama yang dimenangkan umat Islam melawan kaum kafir Quraisy?",
            options: ["Perang Uhud", "Perang Badar", "Perang Khandaq", "Perang Tabuk"],
            correctAnswer: "Perang Badar",
            explanation: "Perang Badar terjadi pada 17 Ramadhan 2 H. Pasukan Muslim (313 orang) dipimpin Nabi ﷺ mengalahkan 1000 Quraisy di bawah Abu Jahl.",
            hint: "Terjadi di bulan Ramadhan tahun ke-2 Hijriah."
          },
          {
            id: 72,
            question: "Pada perang manakah umat Islam mengalami kekalahan karena pasukan pemanah meninggalkan posnya?",
            options: ["Perang Badar", "Perang Uhud", "Perang Hunain", "Perang Mu'tah"],
            correctAnswer: "Perang Uhud",
            explanation: "Terjadi pada Syawal 3 H. 700 Muslim dipimpin Nabi ﷺ melawan 3000 Quraisy dipimpin Abu Sufyan. Kekalahan terjadi karena ketidaktaatan pemanah.",
            hint: "Terjadi setahun setelah Perang Badar di dekat gunung Uhud."
          },
          {
            id: 73,
            question: `Apa nama strategi parit yang digunakan umat Islam dalam Perang Ahzab atas usulan Salman Al-Farisi ${RA}?`,
            options: ["Badar", "Uhud", "Khandaq", "Khaibar"],
            correctAnswer: "Khandaq",
            explanation: "Terjadi pada Syawal 5 H. 3000 Muslim dipimpin Nabi ﷺ bertahan dari 10.000 pasukan Ahzab (Sekutu) dipimpin Abu Sufyan dengan parit raksasa.",
            hint: "Dikenal juga sebagai Perang Ahzab (Sekutu)."
          },
          {
            id: 74,
            question: "Peristiwa pembebasan kota Makkah tanpa pertumpahan darah pada tahun 8 Hijriah disebut...",
            options: ["Hijrah", "Isra Mi'raj", "Fathu Makkah", "Haji Wada"],
            correctAnswer: "Fathu Makkah",
            explanation: "Terjadi pada Ramadhan 8 H. Nabi ﷺ memimpin 10.000 pasukan Muslim memasuki Makkah. Abu Sufyan menyerah dan masuk Islam.",
            hint: "Kemenangan mutlak yang mengakhiri permusuhan Quraisy."
          },
          {
            id: 75,
            question: "Siapakah panglima perang yang dijuluki 'Pedang Allah yang Terhunus' (Saifullah Al-Maslul)?",
            options: [`Khalid bin Walid ${RA}`, `Hamzah bin Abdul Muthalib ${RA}`, `Sa'ad bin Abi Waqqas ${RA}`, `Zaid bin Haritsah ${RA}`],
            correctAnswer: `Khalid bin Walid ${RA}`,
            explanation: `Khalid bin Walid ${RA} adalah panglima jenius yang memimpin kemenangan di Mu'tah (8 H) dan Yarmuk, tidak pernah kalah dalam ratusan laga.`,
            hint: "Panglima yang masuk Islam setelah Perjanjian Hudaibiyah."
          },
          {
            id: 76,
            question: "Perjanjian damai antara umat Islam dan kaum Quraisy yang terjadi sebelum Fathu Makkah adalah...",
            options: ["Perjanjian Aqabah", "Perjanjian Hudaibiyah", "Piagam Madinah", "Perjanjian Giza"],
            correctAnswer: "Perjanjian Hudaibiyah",
            explanation: "Terjadi pada Dzulqa'dah 6 H antara Nabi ﷺ dan Suhail bin Amr (wakil Quraisy). Menjadi pintu pembuka kemenangan Fathu Makkah.",
            hint: "Gencatan senjata selama 10 tahun yang dilanggar Quraisy."
          },
          {
            id: 77,
            question: "Berapa jumlah pasukan muslim dalam Perang Badar yang berhasil mengalahkan 1000 pasukan Quraisy?",
            options: ["313 orang", "1000 orang", "3000 orang", "10.000 orang"],
            correctAnswer: "313 orang",
            explanation: "Pada 17 Ramadhan 2 H, 313 Muslim (dipimpin Nabi ﷺ) mengalahkan 1000 Quraisy (dipimpin Abu Jahl). 14 Muslim syahid, 70 Quraisy tewas.",
            hint: "Jumlah yang sangat sedikit namun menang dengan pertolongan Allah."
          }
        ]
      },
      {
        id: 6,
        title: 'Tafsir Ayat Sejarah',
        description: 'Mendalami makna ayat-ayat Al-Qur\'an yang berkaitan dengan peristiwa besar dalam sejarah Islam.',
        difficulty: 'Sulit',
        icon: 'Map',
        keyTakeaways: [
          "Surah Al-Fil menceritakan tentang kegagalan pasukan bergajah Abrahah.",
          "Surah Al-Kautsar turun untuk menghibur Nabi saat putra beliau wafat.",
          "Surah An-Nasr mengisyaratkan kemenangan mutlak Islam (Fathu Makkah)."
        ],
        questions: [
          {
            id: 78,
            question: "Surah apakah yang menceritakan tentang peristiwa penyerangan Ka'bah oleh pasukan bergajah Abrahah?",
            options: ["Al-Fil", "Al-Quraysh", "Al-Lahab", "Al-Humazah"],
            correctAnswer: "Al-Fil",
            explanation: "Surah Al-Fil (Gajah) mengisahkan bagaimana Allah menghancurkan pasukan Abrahah yang ingin merobohkan Ka'bah.",
            hint: "Nama surah ini berarti 'Gajah'."
          },
          {
            id: 79,
            question: "Surah Al-Kautsar diturunkan Allah untuk menghibur Nabi Muhammad ﷺ ketika beliau diejek karena...",
            options: ["Kalah perang", "Putra beliau wafat", "Miskin", "Tidak punya pengikut"],
            correctAnswer: "Putra beliau wafat",
            explanation: "Kaum kafir mengejek Nabi 'abtar' (terputus keturunannya) saat putra beliau wafat, lalu Allah menurunkan Al-Kautsar sebagai penghiburan.",
            hint: "Berkaitan dengan keturunan atau anak laki-laki."
          },
          {
            id: 80,
            question: "Surah yang mengisyaratkan tentang kemenangan besar umat Islam (Fathu Makkah) dan dekatnya ajal Nabi adalah...",
            options: ["An-Nasr", "Al-Fath", "Al-Ikhlas", "Al-Kafirun"],
            correctAnswer: "An-Nasr",
            explanation: "Surah An-Nasr menceritakan tentang datangnya pertolongan Allah dan kemenangan, serta perintah bertasbih karena tugas risalah hampir selesai.",
            hint: "Nama surah ini berarti 'Pertolongan'."
          }
        ]
      }
    ]
  },
  {
    id: 'Aqidah',
    title: 'Aqidah & Iman',
    description: `Memperdalam keyakinan kepada Allah ${SWT} dan rukun iman.`,
    levels: [
      {
        id: 1,
        title: 'Rukun Iman Dasar',
        description: 'Mengenal enam pilar keimanan seorang Muslim.',
        difficulty: 'Mudah',
        icon: 'ShieldCheck',
        keyTakeaways: [
          "Rukun Iman berjumlah 6.",
          "Iman kepada Allah adalah yang pertama.",
          "Malaikat memiliki tugas-tugas khusus dari Allah.",
          "Percaya pada takdir (Qada & Qadar) adalah bagian dari iman."
        ],
        questions: [
          {
            id: 15,
            question: "Ada berapakah jumlah Rukun Iman dalam Islam?",
            options: ["5", "6", "7", "4"],
            correctAnswer: "6",
            explanation: "Rukun Iman ada 6: Iman kepada Allah, Malaikat, Kitab, Rasul, Hari Kiamat, serta Qada dan Qadar.",
            hint: "Satu lebih banyak dari Rukun Islam."
          },
          {
            id: 16,
            question: "Siapakah malaikat yang bertugas meniup sangkakala pada hari kiamat?",
            options: ["Jibril", "Mikail", "Israfil", "Izrail"],
            correctAnswer: "Israfil",
            explanation: `Malaikat Israfil bertugas meniup sangkakala atas perintah Allah ${SWT}.`,
            hint: "Namanya berakhiran '-fil'."
          },
          {
            id: 17,
            question: "Iman kepada Hari Akhir merupakan rukun iman yang ke-...",
            options: ["3", "4", "5", "6"],
            correctAnswer: "5",
            explanation: "Iman kepada Hari Akhir atau Hari Kiamat adalah rukun iman yang kelima.",
            hint: "Sebelum rukun iman terakhir (Qada & Qadar)."
          },
          {
            id: 18,
            question: `Siapakah malaikat yang bertugas mencabut nyawa?`,
            options: ["Munkar", "Nakir", "Izrail", "Malik"],
            correctAnswer: "Izrail",
            explanation: "Malaikat Izrail bertugas mencabut nyawa seluruh makhluk hidup.",
            hint: "Malaikat Maut."
          },
          {
            id: 19,
            question: `Kitab Injil diturunkan kepada Nabi...`,
            options: [`Musa ${AS}`, `Isa ${AS}`, `Daud ${AS}`, `Ibrahim ${AS}`],
            correctAnswer: `Isa ${AS}`,
            explanation: `Kitab Injil diturunkan oleh Allah ${SWT} kepada Nabi Isa ${AS}.`,
            hint: "Nabi yang lahir tanpa ayah."
          },
          {
            id: 20,
            question: `Sifat wajib bagi Rasul yang berarti 'Dapat Dipercaya' adalah...`,
            options: ["Siddiq", "Amanah", "Tabligh", "Fathanah"],
            correctAnswer: "Amanah",
            explanation: "Amanah berarti dapat dipercaya, Siddiq berarti benar, Tabligh berarti menyampaikan, dan Fathanah berarti cerdas.",
            hint: "Sama dengan gelar Al-Amin."
          },
          {
            id: 21,
            question: `Percaya kepada Qada dan Qadar berarti percaya kepada...`,
            options: ["Malaikat", "Kitab", "Takdir Allah", "Hari Kiamat"],
            correctAnswer: "Takdir Allah",
            explanation: `Qada dan Qadar adalah ketetapan dan takdir Allah ${SWT} atas segala sesuatu.`,
            hint: "Ketetapan Allah."
          }
        ]
      },
      {
        id: 2,
        title: 'Asmaul Husna',
        description: 'Mengenal nama-nama Allah yang indah dan artinya.',
        difficulty: 'Sedang',
        icon: 'Sparkles',
        keyTakeaways: [
          "Asmaul Husna berjumlah 99.",
          "Ar-Rahman berarti Maha Pengasih.",
          "Al-Malik berarti Maha Merajai.",
          "Al-Khaliq berarti Maha Pencipta."
        ],
        questions: [
          {
            id: 29,
            question: `Apa arti dari nama Allah ${SWT} 'Ar-Rahman'?`,
            options: ["Maha Penyayang", "Maha Pengasih", "Maha Mengetahui", "Maha Kuasa"],
            correctAnswer: "Maha Pengasih",
            explanation: "Ar-Rahman berarti Allah Maha Pengasih kepada seluruh makhluk-Nya.",
            hint: "Nama yang sering diucapkan dalam Basmalah."
          },
          {
            id: 30,
            question: `Apa arti dari nama Allah ${SWT} 'Al-Malik'?`,
            options: ["Maha Merajai", "Maha Suci", "Maha Sejahtera", "Maha Pemberi Keamanan"],
            correctAnswer: "Maha Merajai",
            explanation: "Al-Malik berarti Allah adalah Penguasa atau Raja atas segala sesuatu.",
            hint: "Artinya adalah Raja."
          },
          {
            id: 31,
            question: `Apa arti dari nama Allah ${SWT} 'Al-Quddus'?`,
            options: ["Maha Merajai", "Maha Suci", "Maha Sejahtera", "Maha Pemberi Keamanan"],
            correctAnswer: "Maha Suci",
            explanation: "Al-Quddus berarti Allah Maha Suci dari segala kekurangan.",
            hint: "Suci dari segala cela."
          },
          {
            id: 32,
            question: `Berapa jumlah Asmaul Husna yang umum diketahui?`,
            options: ["25", "33", "99", "100"],
            correctAnswer: "99",
            explanation: "Asmaul Husna atau nama-nama Allah yang baik berjumlah 99.",
            hint: "Kurang satu dari seratus."
          },
          {
            id: 33,
            question: `Apa arti dari nama Allah ${SWT} 'Al-Khaliq'?`,
            options: ["Maha Pencipta", "Maha Pemberi Rezeki", "Maha Pengampun", "Maha Melihat"],
            correctAnswer: "Maha Pencipta",
            explanation: "Al-Khaliq berarti Allah adalah Dzat yang menciptakan segala sesuatu.",
            hint: "Dzat yang menciptakan."
          },
          {
            id: 34,
            question: `Apa arti dari nama Allah ${SWT} 'As-Sami'?`,
            options: ["Maha Melihat", "Maha Mendengar", "Maha Mengetahui", "Maha Bijaksana"],
            correctAnswer: "Maha Mendengar",
            explanation: "As-Sami berarti Allah Maha Mendengar segala sesuatu, baik yang nyata maupun yang tersembunyi.",
            hint: "Mendengar doa hamba-Nya."
          },
          {
            id: 35,
            question: `Apa arti dari nama Allah ${SWT} 'Al-Bashir'?`,
            options: ["Maha Melihat", "Maha Mendengar", "Maha Mengetahui", "Maha Bijaksana"],
            correctAnswer: "Maha Melihat",
            explanation: "Al-Bashir berarti Allah Maha Melihat segala sesuatu di alam semesta ini.",
            hint: "Melihat yang tersembunyi sekalipun."
          }
        ]
      },
      {
        id: 3,
        title: 'Rukun Islam',
        description: 'Mempelajari lima pilar utama dalam beragama Islam.',
        difficulty: 'Mudah',
        icon: 'Star',
        keyTakeaways: [
          "Rukun Islam berjumlah 5.",
          "Syahadat adalah pintu masuk Islam.",
          "Shalat adalah tiang agama.",
          "Puasa Ramadhan mendidik kesabaran.",
          "Zakat mensucikan harta.",
          "Haji wajib bagi yang mampu."
        ],
        questions: [
          {
            id: 78,
            question: "Ada berapakah jumlah Rukun Islam?",
            options: ["3", "4", "5", "6"],
            correctAnswer: "5",
            explanation: "Rukun Islam ada 5: Syahadat, Shalat, Zakat, Puasa, dan Haji.",
            hint: "Satu lebih sedikit dari Rukun Iman."
          },
          {
            id: 79,
            question: "Apa bunyi kalimat pertama dalam Syahadat (Persaksian)?",
            options: ["Asyhadu alla ilaha illallah", "Wa asyhadu anna muhammadar rasulullah", "Alhamdulillah", "Subhanallah"],
            correctAnswer: "Asyhadu alla ilaha illallah",
            explanation: "Syahadat pertama adalah persaksian bahwa tidak ada Tuhan selain Allah.",
            hint: "Persaksian tentang keesaan Allah."
          },
          {
            id: 80,
            question: "Berapa kali umat Islam wajib melaksanakan shalat fardhu dalam sehari semalam?",
            options: ["3 kali", "5 kali", "7 kali", "17 kali"],
            correctAnswer: "5 kali",
            explanation: "Shalat fardhu wajib dilaksanakan 5 kali: Subuh, Dzuhur, Ashar, Maghrib, dan Isya.",
            hint: "Sesuai dengan jumlah Rukun Islam."
          },
          {
            id: 81,
            question: "Ibadah mengeluarkan sebagian harta untuk diberikan kepada yang berhak disebut...",
            options: ["Infaq", "Sedekah", "Zakat", "Hadiah"],
            correctAnswer: "Zakat",
            explanation: "Zakat adalah rukun Islam ketiga yang bertujuan mensucikan harta dan membantu sesama.",
            hint: "Kewajiban harta bagi yang mampu."
          },
          {
            id: 82,
            question: "Pada bulan apakah umat Islam diwajibkan melaksanakan ibadah puasa (Sawm)?",
            options: ["Syawal", "Ramadhan", "Muharram", "Dzulhijjah"],
            correctAnswer: "Ramadhan",
            explanation: "Puasa wajib dilaksanakan selama satu bulan penuh pada bulan Ramadhan.",
            hint: "Bulan diturunkannya Al-Qur'an."
          },
          {
            id: 83,
            question: "Ibadah Haji wajib dilaksanakan bagi umat Islam yang...",
            options: ["Kaya saja", "Mampu (Istitha'ah)", "Sudah tua", "Ingin jalan-jalan"],
            correctAnswer: "Mampu (Istitha'ah)",
            explanation: "Haji adalah rukun Islam kelima yang wajib bagi mereka yang mampu secara fisik, mental, dan finansial.",
            hint: "Syarat utamanya adalah kemampuan."
          },
          {
            id: 84,
            question: "Syahadat kepada Rasulullah berarti bersaksi bahwa Nabi Muhammad adalah...",
            options: ["Tuhan", "Malaikat", "Utusan Allah", "Raja"],
            correctAnswer: "Utusan Allah",
            explanation: `Syahadat kedua berbunyi 'Wa asyhadu anna Muhammadar Rasulullah' yang berarti Muhammad adalah utusan Allah ${SWT}.`,
            hint: `Rasulullah ${SAW}.`
          },
          {
            id: 85,
            question: "Apa makna spiritual terdalam dari kalimat Syahadat?",
            options: ["Hanya sekadar ucapan", "Penyerahan diri total kepada Allah", "Identitas budaya", "Syarat administratif"],
            correctAnswer: "Penyerahan diri total kepada Allah",
            explanation: "Syahadat bukan sekadar ucapan, melainkan komitmen hati untuk tunduk dan patuh hanya kepada Allah SWT.",
            hint: "Berhubungan dengan ketulusan hati."
          },
          {
            id: 86,
            question: "Mengapa shalat disebut sebagai 'Tiang Agama'?",
            options: ["Karena gerakannya sulit", "Karena menghubungkan hamba langsung dengan Penciptanya", "Karena dilakukan di masjid", "Karena wajib bagi orang kaya"],
            correctAnswer: "Karena menghubungkan hamba langsung dengan Penciptanya",
            explanation: "Shalat adalah sarana komunikasi langsung antara manusia dengan Allah, yang menjaga tegaknya iman seseorang.",
            hint: "Hubungan vertikal dengan Allah."
          },
          {
            id: 87,
            question: "Apa salah satu hikmah sejarah diwajibkannya puasa di bulan Ramadhan?",
            options: ["Untuk menghemat makanan", "Karena bulan diturunkannya Al-Qur'an", "Agar orang kaya merasakan lapar", "Karena cuaca sedang panas"],
            correctAnswer: "Karena bulan diturunkannya Al-Qur'an",
            explanation: "Ramadhan dipilih sebagai bulan puasa karena merupakan bulan mulia di mana Al-Qur'an pertama kali diturunkan.",
            hint: "Bulan Nuzulul Qur'an."
          },
          {
            id: 88,
            question: "Bagaimana zakat dapat mensucikan harta seseorang?",
            options: ["Dengan menambah jumlah uang", "Dengan membersihkan hak orang miskin yang ada di dalam harta kita", "Dengan membuat kita terkenal", "Dengan menghapus semua dosa besar"],
            correctAnswer: "Dengan membersihkan hak orang miskin yang ada di dalam harta kita",
            explanation: "Zakat mengeluarkan hak orang lain yang dititipkan Allah dalam harta kita, sehingga sisa harta menjadi berkah dan suci.",
            hint: "Membersihkan hak orang lain."
          },
          {
            id: 89,
            question: "Apa salah satu adab/etika terpenting saat melaksanakan ibadah Haji?",
            options: ["Membawa banyak uang", "Menjaga lisan dari kata-kata kotor dan pertengkaran", "Berfoto di depan Ka'bah", "Membeli banyak oleh-oleh"],
            correctAnswer: "Menjaga lisan dari kata-kata kotor dan pertengkaran",
            explanation: "Selama berhaji, terutama saat berihram, dilarang berkata kotor (rafats), berbuat fasik, dan berbantah-bantahan.",
            hint: "Menjaga kesabaran dan ucapan."
          },
          {
            id: 90,
            question: "Apa tujuan utama dari ibadah shalat dalam kehidupan seorang Muslim?",
            options: ["Hanya menggugurkan kewajiban", "Mencegah perbuatan keji dan munkar", "Agar dipuji orang lain", "Hanya rutinitas fisik"],
            correctAnswer: "Mencegah perbuatan keji dan munkar",
            explanation: "Sebagaimana firman Allah dalam QS. Al-Ankabut: 45, shalat yang benar akan mencegah pelakunya dari perbuatan keji dan munkar.",
            hint: "Membangun karakter dan akhlak mulia."
          },
          {
            id: 91,
            question: "Kapan ibadah puasa Ramadhan pertama kali diwajibkan bagi umat Islam?",
            options: ["Tahun ke-1 Hijriah", "Tahun ke-2 Hijriah", "Tahun ke-5 Hijriah", "Tahun ke-10 Hijriah"],
            correctAnswer: "Tahun ke-2 Hijriah",
            explanation: "Kewajiban puasa Ramadhan diturunkan pada bulan Sya'ban tahun ke-2 Hijriah, tak lama setelah kiblat berpindah ke Ka'bah.",
            hint: "Dua tahun setelah Nabi Muhammad ﷺ pindah ke Madinah."
          },
          {
            id: 92,
            question: "Apa yang dimaksud dengan 'Wukuf' di Arafah dalam rangkaian ibadah Haji?",
            options: ["Berlari-lari kecil antara Shafa dan Marwah", "Berdiam diri, berdzikir, dan berdoa di Padang Arafah", "Melempar batu ke tiang Jumrah", "Mengelilingi Ka'bah sebanyak tujuh kali"],
            correctAnswer: "Berdiam diri, berdzikir, dan berdoa di Padang Arafah",
            explanation: "Wukuf adalah puncak ibadah haji yang dilakukan pada 9 Dzulhijjah, di mana jamaah berdiam diri untuk beribadah kepada Allah.",
            hint: "Merupakan rukun haji yang paling utama (Al-Hajju Arafah)."
          },
          {
            id: 93,
            question: "Selain membantu fakir miskin, apa hikmah spiritual dari menunaikan Zakat?",
            options: ["Menambah kekayaan materi secara instan", "Membersihkan hati dari sifat kikir dan cinta dunia yang berlebihan", "Menjadi terkenal di kalangan masyarakat", "Mendapatkan jabatan yang lebih tinggi"],
            correctAnswer: "Membersihkan hati dari sifat kikir dan cinta dunia yang berlebihan",
            explanation: "Zakat berfungsi sebagai 'tazkiyah' atau pensuci jiwa dari sifat kikir (pelit) dan keterikatan yang berlebihan pada harta dunia.",
            hint: "Pembersih jiwa dan harta."
          },
          {
            id: 94,
            question: "Mengapa Syahadat disebut sebagai rukun Islam yang paling utama?",
            options: ["Karena paling mudah diucapkan", "Karena merupakan pondasi dan syarat sahnya seluruh amal ibadah", "Karena tidak membutuhkan biaya", "Karena hanya diucapkan sekali seumur hidup"],
            correctAnswer: "Karena merupakan pondasi dan syarat sahnya seluruh amal ibadah",
            explanation: "Tanpa Syahadat (tauhid), amal ibadah lainnya tidak akan diterima oleh Allah. Ia adalah pintu gerbang menuju Islam.",
            hint: "Akar dari pohon keimanan."
          },
          {
            id: 95,
            question: "Apa makna spiritual dari ibadah Shalat bagi seorang Muslim?",
            options: ["Hanya gerakan olahraga", "Sarana Mi'raj (pertemuan spiritual) hamba dengan Tuhannya", "Cara untuk pamer kesalehan", "Hanya sekadar rutinitas harian"],
            correctAnswer: "Sarana Mi'raj (pertemuan spiritual) hamba dengan Tuhannya",
            explanation: "Shalat adalah momen di mana seorang hamba berkomunikasi langsung dan sangat dekat dengan Allah SWT.",
            hint: "Hubungan yang sangat intim dengan Pencipta."
          },
          {
            id: 96,
            question: "Apa hikmah utama dari kewajiban berpuasa di bulan Ramadhan?",
            options: ["Untuk diet", "Meningkatkan ketaqwaan dan empati kepada sesama", "Agar bisa makan enak saat berbuka", "Hanya mengikuti tradisi"],
            correctAnswer: "Meningkatkan ketaqwaan dan empati kepada sesama",
            explanation: "Puasa melatih pengendalian diri, kesabaran, dan rasa syukur, serta menumbuhkan rasa peduli terhadap mereka yang kelaparan.",
            hint: "Tujuan akhirnya adalah menjadi orang yang bertaqwa (La'allakum tattaqun)."
          },
          {
            id: 97,
            question: "Apa peran Zakat dalam menciptakan keadilan sosial?",
            options: ["Membuat orang kaya semakin kaya", "Mendistribusikan kekayaan agar tidak hanya berputar di kalangan orang kaya saja", "Hanya sebagai formalitas agama", "Menghilangkan kemiskinan secara instan tanpa usaha"],
            correctAnswer: "Mendistribusikan kekayaan agar tidak hanya berputar di kalangan orang kaya saja",
            explanation: "Zakat memastikan bahwa harta beredar ke seluruh lapisan masyarakat, membantu yang lemah, dan mengurangi kesenjangan sosial.",
            hint: "Pemerataan ekonomi umat."
          },
          {
            id: 98,
            question: "Apa simbolisme spiritual dari pakaian Ihram saat melaksanakan Haji?",
            options: ["Pakaian adat Arab", "Kesetaraan seluruh manusia di hadapan Allah tanpa memandang status sosial", "Hanya seragam jamaah", "Pakaian untuk menahan panas"],
            correctAnswer: "Kesetaraan seluruh manusia di hadapan Allah tanpa memandang status sosial",
            explanation: "Pakaian Ihram yang sederhana dan seragam melambangkan bahwa di hadapan Allah, semua manusia adalah sama, yang membedakan hanyalah taqwanya.",
            hint: "Melambangkan kesederhanaan dan kesetaraan."
          },
          {
            id: 99,
            question: "Mengapa niat sangat penting dalam setiap pelaksanaan Rukun Islam?",
            options: ["Hanya sebagai syarat formal", "Karena niat menentukan diterima atau tidaknya suatu amal (Innamal a'malu binniyat)", "Agar orang lain tahu apa yang kita lakukan", "Niat tidak terlalu penting"],
            correctAnswer: "Karena niat menentukan diterima atau tidaknya suatu amal (Innamal a'malu binniyat)",
            explanation: "Setiap ibadah harus didasari niat yang ikhlas karena Allah agar mendapatkan pahala dan keberkahan.",
            hint: "Segala amal tergantung pada tujuannya."
          },
          {
            id: 107,
            question: "Apa yang dimaksud dengan 'Syahadatain'?",
            options: ["Dua kalimat syahadat (Tauhid dan Rasul)", "Dua kali shalat", "Dua kali zakat", "Dua kali haji"],
            correctAnswer: "Dua kalimat syahadat (Tauhid dan Rasul)",
            explanation: "Syahadatain adalah dua persaksian: persaksian keesaan Allah dan persaksian kerasulan Nabi Muhammad ﷺ.",
            hint: "Dua persaksian utama."
          },
          {
            id: 108,
            question: "Apa pentingnya 'Tuma'ninah' dalam gerakan shalat?",
            options: ["Hanya sebagai variasi gerakan", "Merupakan rukun shalat yang berarti tenang sejenak dalam setiap gerakan", "Agar shalat cepat selesai", "Tidak wajib dilakukan"],
            correctAnswer: "Merupakan rukun shalat yang berarti tenang sejenak dalam setiap gerakan",
            explanation: "Tuma'ninah adalah ketenangan dan kemantapan dalam setiap rukun shalat, tidak terburu-buru.",
            hint: "Ketenangan dalam gerakan."
          },
          {
            id: 109,
            question: "Apa yang dimaksud dengan 'Nisab' dalam ibadah Zakat?",
            options: ["Batas waktu kepemilikan harta", "Batas minimum jumlah harta yang wajib dikeluarkan zakatnya", "Nama orang yang menerima zakat", "Cara menghitung zakat"],
            correctAnswer: "Batas minimum jumlah harta yang wajib dikeluarkan zakatnya",
            explanation: "Nisab adalah ukuran atau batas minimal harta yang jika sudah tercapai, maka wajib dikeluarkan zakatnya.",
            hint: "Batas minimal harta."
          },
          {
            id: 110,
            question: "Apa makna dari 'Imsak' yang sering kita dengar saat bulan Ramadhan?",
            options: ["Waktu untuk mulai makan sahur", "Waktu untuk mulai menahan diri dari hal-hal yang membatalkan puasa", "Waktu untuk berbuka puasa", "Waktu untuk shalat tarawih"],
            correctAnswer: "Waktu untuk mulai menahan diri dari hal-hal yang membatalkan puasa",
            explanation: "Imsak secara bahasa berarti menahan. Biasanya digunakan sebagai tanda peringatan beberapa menit sebelum waktu Subuh tiba.",
            hint: "Waktu untuk mulai menahan."
          },
          {
            id: 111,
            question: "Apa yang dilambangkan oleh ibadah 'Sa'i' (berlari kecil antara Shafa dan Marwah)?",
            options: ["Hanya olahraga fisik", "Perjuangan dan tawakal Siti Hajar mencari air untuk Nabi Ismail AS", "Tradisi penduduk Makkah", "Cara untuk masuk ke Ka'bah"],
            correctAnswer: "Perjuangan dan tawakal Siti Hajar mencari air untuk Nabi Ismail AS",
            explanation: "Sa'i mengenang perjuangan Siti Hajar yang gigih mencari air di padang pasir yang tandus dengan penuh tawakal kepada Allah.",
            hint: "Kisah Siti Hajar dan air Zamzam."
          }
        ]
      },
      {
        id: 4,
        title: 'Rukun Islam (Pendalaman)',
        description: 'Pendalaman materi tentang lima pilar utama Islam beserta adab dan hikmahnya.',
        difficulty: 'Sedang',
        icon: 'Lightbulb',
        keyTakeaways: [
          "Syahadat adalah komitmen tauhid.",
          "Shalat adalah tiang yang harus ditegakkan.",
          "Zakat adalah hak fakir miskin dalam harta kita.",
          "Puasa adalah perisai dari api neraka.",
          "Haji adalah perjalanan menuju Allah."
        ],
        questions: [
          {
            id: 100,
            question: "Apa syarat utama agar kalimat Syahadat sah dan diterima oleh Allah?",
            options: ["Diucapkan dengan keras", "Diucapkan dengan ilmu, keyakinan, dan keikhlasan", "Diucapkan di depan banyak orang", "Diucapkan dalam bahasa Arab saja"],
            correctAnswer: "Diucapkan dengan ilmu, keyakinan, dan keikhlasan",
            explanation: "Syahadat menuntut pemahaman (ilmu), keyakinan tanpa ragu, dan keikhlasan hanya karena Allah.",
            hint: "Bukan sekadar ucapan di lisan."
          },
          {
            id: 101,
            question: "Apa yang dimaksud dengan 'Khusyuk' dalam ibadah Shalat?",
            options: ["Menangis saat shalat", "Menghadirkan hati dan pikiran sepenuhnya hanya kepada Allah", "Membaca surat yang panjang", "Shalat dengan gerakan yang sangat lambat"],
            correctAnswer: "Menghadirkan hati dan pikiran sepenuhnya hanya kepada Allah",
            explanation: "Khusyuk adalah ketenangan jiwa dan konsentrasi penuh saat menghadap Allah dalam shalat.",
            hint: "Ketenangan hati dan fokus."
          },
          {
            id: 102,
            question: "Siapa sajakah golongan yang berhak menerima Zakat (Mustahik)?",
            options: ["Semua orang muslim", "8 golongan (Asnaf) yang disebutkan dalam Al-Qur'an", "Hanya anak yatim", "Siapa saja yang meminta"],
            correctAnswer: "8 golongan (Asnaf) yang disebutkan dalam Al-Qur'an",
            explanation: "Dalam QS. At-Taubah: 60, Allah menetapkan 8 golongan penerima zakat, termasuk fakir, miskin, dan mualaf.",
            hint: "Ada 8 kelompok tertentu."
          },
          {
            id: 103,
            question: "Apa yang dimaksud dengan 'Lailatul Qadar' yang dicari saat berpuasa Ramadhan?",
            options: ["Malam pertama Ramadhan", "Malam yang lebih baik dari seribu bulan", "Malam saat Idul Fitri", "Malam saat gerhana bulan"],
            correctAnswer: "Malam yang lebih baik dari seribu bulan",
            explanation: "Lailatul Qadar adalah malam kemuliaan di bulan Ramadhan di mana amal ibadah dilipatgandakan pahalanya.",
            hint: "Malam yang sangat istimewa di 10 hari terakhir."
          },
          {
            id: 104,
            question: "Apa makna dari 'Thawaf' mengelilingi Ka'bah dalam ibadah Haji?",
            options: ["Hanya olahraga fisik", "Simbol ketaatan dan menjadikan Allah sebagai pusat kehidupan", "Mencari berkah dari batu Ka'bah", "Tradisi nenek moyang"],
            correctAnswer: "Simbol ketaatan dan menjadikan Allah sebagai pusat kehidupan",
            explanation: "Thawaf melambangkan bahwa seluruh gerak kehidupan seorang Muslim harus berpusat pada pengabdian kepada Allah.",
            hint: "Allah sebagai pusat segalanya."
          },
          {
            id: 105,
            question: "Apa perbedaan antara Zakat Fitrah dan Zakat Mal?",
            options: ["Tidak ada perbedaan", "Zakat Fitrah untuk jiwa (saat Ramadhan), Zakat Mal untuk harta", "Zakat Fitrah untuk orang kaya, Zakat Mal untuk orang miskin", "Zakat Fitrah wajib, Zakat Mal sunnah"],
            correctAnswer: "Zakat Fitrah untuk jiwa (saat Ramadhan), Zakat Mal untuk harta",
            explanation: "Zakat Fitrah wajib bagi setiap jiwa di bulan Ramadhan, sedangkan Zakat Mal wajib atas harta yang telah mencapai nisab dan haul.",
            hint: "Satu untuk menyucikan diri, satu untuk menyucikan harta."
          },
          {
            id: 106,
            question: "Bagaimana cara menjaga agar ibadah puasa kita tidak hanya mendapatkan lapar dan dahaga saja?",
            options: ["Dengan tidur sepanjang hari", "Dengan menjaga lisan dan anggota tubuh dari perbuatan maksiat", "Dengan makan sahur yang banyak", "Dengan berbuka dengan makanan mewah"],
            correctAnswer: "Dengan menjaga lisan dan anggota tubuh dari perbuatan maksiat",
            explanation: "Puasa yang sempurna adalah menahan diri dari lapar, dahaga, serta segala hal yang membatalkan pahala puasa seperti berbohong dan ghibah.",
            hint: "Menjaga kualitas ibadah."
          }
        ]
      },
      {
        id: 5,
        title: 'Malaikat & Tugasnya',
        description: 'Mengenal lebih dekat para malaikat Allah dan tugas-tugas yang mereka emban.',
        difficulty: 'Sedang',
        icon: 'ShieldCheck',
        keyTakeaways: [
          "Malaikat diciptakan dari cahaya (nur).",
          "Malaikat tidak memiliki hawa nafsu dan selalu taat.",
          "Jibril adalah pemimpin para malaikat.",
          "Setiap manusia didampingi malaikat pencatat amal."
        ],
        questions: [
          {
            id: 201,
            question: "Malaikat manakah yang bertugas menyampaikan wahyu kepada para Nabi?",
            options: ["Mikail", "Jibril", "Israfil", "Izrail"],
            correctAnswer: "Jibril",
            explanation: "Malaikat Jibril adalah penyampai wahyu Allah kepada para Nabi and Rasul.",
            hint: "Malaikat yang menemani Nabi saat Isra Mi'raj."
          },
          {
            id: 202,
            question: "Malaikat Mikail memiliki tugas utama untuk...",
            options: ["Mencabut nyawa", "Meniup sangkakala", "Membagi rezeki dan mengatur hujan", "Menjaga pintu surga"],
            correctAnswer: "Membagi rezeki dan mengatur hujan",
            explanation: "Malaikat Mikail ditugaskan Allah untuk mengatur pembagian rezeki dan fenomena alam seperti hujan.",
            hint: "Berkaitan dengan kesejahteraan makhluk."
          },
          {
            id: 203,
            question: "Siapakah nama malaikat yang bertugas menjaga pintu Neraka?",
            options: ["Ridwan", "Malik", "Munkar", "Nakir"],
            correctAnswer: "Malik",
            explanation: "Malaikat Malik adalah penjaga neraka yang memiliki karakter tegas dan keras.",
            hint: "Namanya terdiri dari 5 huruf."
          }
        ]
      },
      {
        id: 6,
        title: 'Kitab-Kitab Allah',
        description: 'Mempelajari kitab-kitab suci yang diturunkan Allah kepada para Rasul-Nya.',
        difficulty: 'Sedang',
        icon: 'BookOpen',
        keyTakeaways: [
          "Ada 4 kitab utama yang wajib diyakini.",
          "Taurat diturunkan kepada Nabi Musa AS.",
          "Zabur diturunkan kepada Nabi Daud AS.",
          "Al-Qur'an adalah kitab penyempurna seluruh kitab sebelumnya."
        ],
        questions: [
          {
            id: 204,
            question: "Kitab Zabur diturunkan Allah kepada Nabi...",
            options: ["Musa AS", "Isa AS", "Daud AS", "Ibrahim AS"],
            correctAnswer: "Daud AS",
            explanation: "Kitab Zabur berisi puji-pujian dan doa yang diturunkan kepada Nabi Daud AS.",
            hint: "Nabi yang memiliki suara sangat merdu."
          },
          {
            id: 205,
            question: "Apa bahasa asli dari kitab Taurat yang diturunkan kepada Nabi Musa AS?",
            options: ["Arab", "Ibrani", "Suryani", "Yunani"],
            correctAnswer: "Ibrani",
            explanation: "Kitab Taurat diturunkan dalam bahasa Ibrani untuk kaum Bani Israil.",
            hint: "Bahasa kuno kaum Bani Israil."
          },
          {
            id: 206,
            question: "Al-Qur'an diturunkan secara berangsur-angsur selama kurang lebih...",
            options: ["10 tahun", "23 tahun", "30 tahun", "40 tahun"],
            correctAnswer: "23 tahun",
            explanation: "Al-Qur'an turun selama 22 tahun 2 bulan 22 hari, atau sering dibulatkan menjadi 23 tahun.",
            hint: "Masa dakwah Nabi Muhammad ﷺ."
          }
        ]
      }
    ]
  },
  {
    id: 'Fiqih',
    title: 'Fiqih Ibadah',
    description: `Tata cara ibadah harian sesuai syariat Islam.`,
    levels: [
      {
        id: 1,
        title: 'Thaharah (Bersuci)',
        description: 'Mempelajari cara bersuci, wudhu, dan tayammum.',
        difficulty: 'Mudah',
        keyTakeaways: [
          "Thaharah adalah syarat sah shalat.",
          "Air adalah alat utama bersuci.",
          "Tayammum adalah pengganti wudhu saat darurat.",
          "Wudhu memiliki rukun dan sunnah."
        ],
        questions: [
          {
            id: 36,
            question: "Apa yang harus dilakukan jika tidak ada air untuk berwudhu?",
            options: ["Mandi", "Tayammum", "Istinja", "Shalat tanpa wudhu"],
            correctAnswer: "Tayammum",
            explanation: "Tayammum menggunakan debu yang suci sebagai pengganti wudhu saat tidak ada air atau sakit.",
            hint: "Bersuci dengan debu."
          },
          {
            id: 37,
            question: "Berapa kali kita membasuh wajah saat berwudhu sesuai sunnah?",
            options: ["1 kali", "2 kali", "3 kali", "4 kali"],
            correctAnswer: "3 kali",
            explanation: `Membasuh anggota wudhu sebanyak 3 kali adalah sunnah Nabi Muhammad ${SAW}.`,
            hint: "Jumlah yang disunnahkan."
          },
          {
            id: 38,
            question: "Apa hukumnya berwudhu sebelum melaksanakan shalat fardhu?",
            options: ["Wajib", "Sunnah", "Makruh", "Mubah"],
            correctAnswer: "Wajib",
            explanation: "Berwudhu adalah syarat sah shalat, sehingga hukumnya wajib.",
            hint: "Harus dilakukan."
          },
          {
            id: 39,
            question: "Benda apa yang paling utama digunakan untuk bersuci (Thaharah)?",
            options: ["Tanah", "Batu", "Air", "Tisu"],
            correctAnswer: "Air",
            explanation: "Air adalah alat utama untuk bersuci, selama air tersebut suci dan mensucikan.",
            hint: "Zat cair yang suci."
          },
          {
            id: 40,
            question: "Apa yang membatalkan wudhu di bawah ini?",
            options: ["Makan", "Minum", "Tidur lelap", "Berbicara"],
            correctAnswer: "Tidur lelap",
            explanation: "Tidur lelap yang menghilangkan kesadaran adalah salah satu hal yang membatalkan wudhu.",
            hint: "Kondisi hilang kesadaran."
          },
          {
            id: 41,
            question: "Apa nama air yang suci namun tidak bisa digunakan untuk bersuci?",
            options: ["Air Mutlak", "Air Musta'mal", "Air Mutanajis", "Air Laut"],
            correctAnswer: "Air Musta'mal",
            explanation: "Air Musta'mal adalah air yang sudah digunakan untuk membasuh anggota wudhu yang wajib.",
            hint: "Air bekas pakai."
          },
          {
            id: 42,
            question: "Bagian tubuh mana yang terakhir dibasuh dalam rukun wudhu?",
            options: ["Telinga", "Kepala", "Kaki", "Tangan"],
            correctAnswer: "Kaki",
            explanation: "Membasuh kedua kaki sampai mata kaki adalah rukun terakhir dalam wudhu.",
            hint: "Anggota tubuh paling bawah."
          }
        ]
      },
      {
        id: 2,
        title: 'Shalat Fardhu',
        description: 'Mempelajari rukun dan tata cara shalat lima waktu.',
        difficulty: 'Sedang',
        icon: 'Clock',
        keyTakeaways: [
          "Shalat wajib 5 kali sehari semalam.",
          "Total rakaat shalat fardhu adalah 17.",
          "Al-Fatihah wajib dibaca di setiap rakaat.",
          "Shalat diakhiri dengan salam."
        ],
        questions: [
          {
            id: 50,
            question: "Berapa jumlah rakaat shalat fardhu dalam sehari semalam?",
            options: ["15", "17", "19", "21"],
            correctAnswer: "17",
            explanation: "Total rakaat shalat fardhu adalah 17: Subuh(2), Dzuhur(4), Ashar(4), Maghrib(3), Isya(4).",
            hint: "Jumlah dari 2+4+4+3+4."
          },
          {
            id: 51,
            question: "Apa nama shalat fardhu yang dikerjakan saat fajar menyingsing?",
            options: ["Dzuhur", "Ashar", "Maghrib", "Subuh"],
            correctAnswer: "Subuh",
            explanation: "Shalat Subuh dikerjakan pada waktu fajar sebelum matahari terbit.",
            hint: "Shalat di pagi buta."
          },
          {
            id: 52,
            question: "Gerakan membungkuk dalam shalat disebut...",
            options: ["Sujud", "Iktidal", "Rukuk", "Takbir"],
            correctAnswer: "Rukuk",
            explanation: "Rukuk adalah gerakan membungkuk dengan meletakkan tangan di lutut.",
            hint: "Setelah berdiri tegak."
          },
          {
            id: 53,
            question: "Apa bacaan yang diucapkan saat memulai shalat?",
            options: ["Al-Fatihah", "Takbiratul Ihram", "Salam", "Tahiyat"],
            correctAnswer: "Takbiratul Ihram",
            explanation: "Shalat dimulai dengan Takbiratul Ihram yaitu mengucapkan 'Allahu Akbar'.",
            hint: "Takbir pertama."
          },
          {
            id: 54,
            question: "Surat apa yang wajib dibaca pada setiap rakaat shalat?",
            options: ["Al-Ikhlas", "Al-Fatihah", "Al-Falaq", "An-Nas"],
            correctAnswer: "Al-Fatihah",
            explanation: "Membaca surat Al-Fatihah adalah rukun shalat yang harus dilakukan di setiap rakaat.",
            hint: "Surat pembuka Al-Qur'an."
          },
          {
            id: 55,
            question: "Berapa jumlah rakaat shalat Maghrib?",
            options: ["2", "3", "4", "5"],
            correctAnswer: "3",
            explanation: "Shalat Maghrib terdiri dari 3 rakaat.",
            hint: "Ganjil."
          },
          {
            id: 56,
            question: "Apa gerakan terakhir dalam shalat?",
            options: ["Sujud", "Tahiyat Akhir", "Salam", "Iktidal"],
            correctAnswer: "Salam",
            explanation: "Shalat diakhiri dengan mengucapkan salam sambil menoleh ke kanan dan ke kiri.",
            hint: "Menoleh ke kanan dan kiri."
          }
        ]
      },
      {
        id: 3,
        title: 'Puasa Ramadhan',
        description: 'Mendalami hukum, rukun, dan hal-hal yang membatalkan puasa.',
        difficulty: 'Sedang',
        icon: 'Star',
        keyTakeaways: [
          "Niat adalah rukun utama puasa.",
          "Menahan diri dari fajar hingga maghrib.",
          "Muntah dengan sengaja membatalkan puasa.",
          "Makan dan minum karena lupa tidak membatalkan puasa."
        ],
        questions: [
          {
            id: 207,
            question: "Kapan waktu dimulainya menahan diri (imsak) dalam berpuasa?",
            options: ["Saat matahari terbit", "Saat terbit fajar shadiq (waktu Subuh)", "Saat jam 6 pagi", "Saat matahari di tengah langit"],
            correctAnswer: "Saat terbit fajar shadiq (waktu Subuh)",
            explanation: "Puasa dimulai sejak terbit fajar shadiq hingga terbenamnya matahari.",
            hint: "Bersamaan dengan masuknya waktu shalat Subuh."
          },
          {
            id: 208,
            question: "Manakah di bawah ini yang membatalkan puasa?",
            options: ["Mimpi basah di siang hari", "Muntah dengan sengaja", "Mandi di siang hari", "Memakai parfum"],
            correctAnswer: "Muntah dengan sengaja",
            explanation: "Muntah dengan sengaja adalah salah satu hal yang membatalkan puasa, sedangkan muntah yang tidak disengaja tidak membatalkan.",
            hint: "Sesuatu yang dilakukan dengan paksaan sendiri."
          },
          {
            id: 209,
            question: "Apa hukumnya jika seseorang makan di siang hari Ramadhan karena benar-benar lupa?",
            options: ["Puasanya batal dan harus qadha", "Puasanya tetap sah dan harus dilanjutkan", "Harus membayar denda (fidyah)", "Harus berpuasa 2 bulan berturut-turut"],
            correctAnswer: "Puasanya tetap sah dan harus dilanjutkan",
            explanation: "Makan atau minum karena lupa adalah rezeki dari Allah dan tidak membatalkan puasa.",
            hint: "Allah Maha Pengampun atas kelupaan hamba-Nya."
          }
        ]
      },
      {
        id: 4,
        title: 'Zakat & Sedekah',
        description: 'Mempelajari kewajiban zakat fitrah, zakat mal, dan keutamaan sedekah.',
        difficulty: 'Sedang',
        icon: 'Heart',
        keyTakeaways: [
          "Zakat Fitrah wajib bagi setiap Muslim di bulan Ramadhan.",
          "Zakat Mal wajib jika harta mencapai nisab dan haul.",
          "Sedekah adalah amalan sunnah yang sangat luas maknanya.",
          "Tangan di atas lebih baik daripada tangan di bawah."
        ],
        questions: [
          {
            id: 210,
            question: "Berapa ukuran Zakat Fitrah yang harus dikeluarkan per jiwa?",
            options: ["1 mud", "1 sha' (sekitar 2.5 - 3 kg beras)", "5 kg beras", "10 kg beras"],
            correctAnswer: "1 sha' (sekitar 2.5 - 3 kg beras)",
            explanation: "Ukuran zakat fitrah adalah 1 sha' makanan pokok daerah setempat.",
            hint: "Ukuran standar yang digunakan sejak zaman Nabi."
          },
          {
            id: 211,
            question: "Apa syarat waktu (haul) untuk zakat mal (harta)?",
            options: ["Dimiliki selama 6 bulan", "Dimiliki selama 1 tahun hijriah", "Dimiliki selama 2 tahun", "Tidak ada syarat waktu"],
            correctAnswer: "Dimiliki selama 1 tahun hijriah",
            explanation: "Zakat mal wajib dikeluarkan jika harta tersebut telah dimiliki selama satu tahun penuh.",
            hint: "Satu putaran tahun."
          },
          {
            id: 212,
            question: "Siapakah golongan 'Gharimin' dalam penerima zakat?",
            options: ["Orang yang sedang dalam perjalanan", "Orang yang terlilit hutang untuk kebaikan", "Orang yang baru masuk Islam", "Orang yang tidak punya pekerjaan"],
            correctAnswer: "Orang yang terlilit hutang untuk kebaikan",
            explanation: "Gharimin adalah orang yang memiliki hutang dan kesulitan melunasinya.",
            hint: "Berkaitan dengan beban hutang."
          }
        ]
      },
      {
        id: 5,
        title: 'Haji & Umrah',
        description: 'Mengenal rukun, wajib, dan tata cara ibadah haji ke Baitullah.',
        difficulty: 'Sulit',
        icon: 'MapPin',
        keyTakeaways: [
          "Haji adalah rukun Islam kelima.",
          "Wukuf di Arafah adalah inti ibadah haji.",
          "Ihram dimulai dari Miqat.",
          "Umrah bisa dilakukan kapan saja, haji hanya di bulan Dzulhijjah."
        ],
        questions: [
          {
            id: 213,
            question: "Apa perbedaan utama antara rukun haji dan wajib haji?",
            options: ["Tidak ada perbedaan", "Rukun jika ditinggalkan tidak sah, wajib jika ditinggalkan sah tapi bayar dam", "Wajib lebih penting dari rukun", "Rukun boleh diganti dengan uang"],
            correctAnswer: "Rukun jika ditinggalkan tidak sah, wajib jika ditinggalkan sah tapi bayar dam",
            explanation: "Rukun haji tidak bisa diganti dengan denda (dam), sedangkan wajib haji bisa diganti dengan dam jika terpaksa ditinggalkan.",
            hint: "Berkaitan dengan keabsahan ibadah."
          },
          {
            id: 214,
            question: "Tempat dimulainya niat ihram dan memakai pakaian ihram disebut...",
            options: ["Wukuf", "Miqat", "Tahallul", "Sa'i"],
            correctAnswer: "Miqat",
            explanation: "Miqat adalah batas waktu atau tempat yang ditetapkan untuk memulai ibadah haji atau umrah.",
            hint: "Batas awal memulai ihram."
          },
          {
            id: 215,
            question: "Mencukur atau memotong rambut sebagai tanda selesainya rangkaian ibadah haji disebut...",
            options: ["Thawaf", "Sa'i", "Tahallul", "Mabit"],
            correctAnswer: "Tahallul",
            explanation: "Tahallul secara bahasa berarti menjadi halal, menandakan selesainya larangan-larangan ihram.",
            hint: "Identik dengan memotong rambut."
          }
        ]
      },
      {
        id: 6,
        title: 'Shalat Sunnah',
        description: 'Mempelajari berbagai shalat sunnah yang dianjurkan untuk menambah pahala.',
        difficulty: 'Sedang',
        icon: 'Sparkles',
        keyTakeaways: [
          "Shalat Rawatib mengiringi shalat fardhu.",
          "Shalat Tahajjud dilakukan di sepertiga malam terakhir.",
          "Shalat Dhuha dilakukan saat matahari naik.",
          "Shalat Witir adalah penutup shalat malam."
        ],
        questions: [
          {
            id: 216,
            question: "Shalat sunnah yang dikerjakan sebelum atau sesudah shalat fardhu disebut...",
            options: ["Shalat Tahajjud", "Shalat Rawatib", "Shalat Istikharah", "Shalat Gerhana"],
            correctAnswer: "Shalat Rawatib",
            explanation: "Shalat Rawatib berfungsi sebagai penyempurna kekurangan dalam shalat fardhu.",
            hint: "Shalat yang 'mengiringi'."
          },
          {
            id: 217,
            question: "Kapan waktu paling utama untuk melaksanakan shalat Tahajjud?",
            options: ["Setelah shalat Isya", "Sebelum tidur", "Sepertiga malam terakhir", "Setelah shalat Subuh"],
            correctAnswer: "Sepertiga malam terakhir",
            explanation: "Tahajjud adalah shalat malam yang dilakukan setelah bangun tidur di waktu sepertiga malam terakhir.",
            hint: "Waktu mustajab sebelum fajar."
          },
          {
            id: 218,
            question: "Shalat sunnah yang dilakukan untuk meminta petunjuk dalam memilih suatu perkara disebut...",
            options: ["Shalat Hajat", "Shalat Istikharah", "Shalat Tasbih", "Shalat Taubat"],
            correctAnswer: "Shalat Istikharah",
            explanation: "Istikharah dilakukan saat seorang Muslim merasa ragu dalam menentukan pilihan.",
            hint: "Shalat meminta pilihan terbaik."
          }
        ]
      }
    ]
  },
  {
    id: 'Akhlak',
    title: 'Akhlak & Adab',
    description: `Membangun karakter mulia sesuai tuntunan Rasulullah ${SAW}.`,
    levels: [
      {
        id: 1,
        title: 'Adab kepada Orang Tua',
        description: 'Mempelajari cara berbakti kepada ayah dan ibu.',
        difficulty: 'Mudah',
        icon: 'Heart',
        keyTakeaways: [
          "Birrul Walidain adalah kewajiban setiap anak.",
          "Ibu berhak mendapatkan penghormatan 3 kali lebih besar.",
          "Dilarang berkata 'Ah' kepada orang tua.",
          "Ridha Allah ada pada ridha orang tua."
        ],
        questions: [
          {
            id: 43,
            question: "Apa istilah dalam Islam untuk berbakti kepada kedua orang tua?",
            options: ["Birrul Walidain", "Uququl Walidain", "Silaturahmi", "Tawadhu"],
            correctAnswer: "Birrul Walidain",
            explanation: "Birrul Walidain adalah perintah Allah untuk berbuat baik dan berbakti kepada orang tua.",
            hint: "Berawal dengan kata 'Birrul'."
          },
          {
            id: 44,
            question: "Siapakah orang yang paling berhak mendapatkan penghormatan terbaik kita?",
            options: ["Ayah", "Ibu", "Guru", "Teman"],
            correctAnswer: "Ibu",
            explanation: `Rasulullah ${SAW} menyebutkan 'Ibumu' sebanyak tiga kali sebelum menyebut 'Ayahmu'.`,
            hint: "Seseorang yang mengandung kita."
          },
          {
            id: 45,
            question: "Apa yang tidak boleh kita ucapkan kepada orang tua saat mereka memerintah kebaikan?",
            options: ["Ya", "Baik", "Ah / Cih", "Tunggu"],
            correctAnswer: "Ah / Cih",
            explanation: `Allah ${SWT} melarang kita berkata 'Ah' atau membentak kedua orang tua.`,
            hint: "Kata keluhan yang singkat."
          },
          {
            id: 46,
            question: "Kapan kita harus mendoakan kedua orang tua kita?",
            options: ["Saat butuh saja", "Setiap saat", "Saat mereka sudah wafat", "Saat lebaran"],
            correctAnswer: "Setiap saat",
            explanation: "Mendoakan orang tua adalah salah satu bentuk bakti yang harus dilakukan terus menerus.",
            hint: "Tidak terbatas waktu."
          },
          {
            id: 47,
            question: "Apa hukum menaati perintah orang tua selama tidak bertentangan dengan agama?",
            options: ["Wajib", "Sunnah", "Mubah", "Makruh"],
            correctAnswer: "Wajib",
            explanation: "Menaati orang tua dalam kebaikan adalah kewajiban bagi setiap anak.",
            hint: "Harus ditaati."
          },
          {
            id: 48,
            question: "Di manakah letak keridhaan Allah ${SWT} menurut hadits Nabi?",
            options: ["Di masjid", "Di dalam harta", "Di dalam ridha orang tua", "Di dalam ilmu"],
            correctAnswer: "Di dalam ridha orang tua",
            explanation: "Ridha Allah terletak pada ridha orang tua, dan murka Allah terletak pada murka orang tua.",
            hint: "Tergantung pada restu orang tua."
          },
          {
            id: 49,
            question: "Apa yang harus kita lakukan jika orang tua sudah wafat?",
            options: ["Melupakan", "Mendoakan & menyambung silaturahmi teman mereka", "Menangis terus", "Berhenti berbakti"],
            correctAnswer: "Mendoakan & menyambung silaturahmi teman mereka",
            explanation: "Berbakti tetap berlanjut setelah orang tua wafat melalui doa dan menjaga hubungan baik dengan kerabat mereka.",
            hint: "Mendoakan dan menjaga hubungan baik."
          }
        ]
      },
      {
        id: 2,
        title: 'Adab Berteman',
        description: 'Mempelajari cara bergaul dengan sesama teman.',
        difficulty: 'Mudah',
        icon: 'Users',
        keyTakeaways: [
          "Mengucap salam saat bertemu teman.",
          "Membantu teman yang kesusahan.",
          "Meminta maaf saat berbuat salah.",
          "Dilarang melakukan Ghibah."
        ],
        questions: [
          {
            id: 57,
            question: "Apa yang harus kita lakukan saat bertemu dengan teman sesama muslim?",
            options: ["Berdiam diri", "Mengucap salam", "Berteriak", "Bersembunyi"],
            correctAnswer: "Mengucap salam",
            explanation: "Mengucapkan salam adalah hak sesama muslim dan dapat menumbuhkan rasa kasih sayang.",
            hint: "Assalamu'alaikum."
          },
          {
            id: 58,
            question: "Bagaimana sikap kita jika teman sedang mengalami kesusahan?",
            options: ["Mengejek", "Membantu sebisa mungkin", "Mengabaikan", "Menertawakan"],
            correctAnswer: "Membantu sebisa mungkin",
            explanation: "Membantu teman yang kesusahan adalah akhlak terpuji yang sangat dianjurkan dalam Islam.",
            hint: "Menolong sesama."
          },
          {
            id: 59,
            question: "Apa yang harus kita lakukan jika kita berbuat salah kepada teman?",
            options: ["Lari", "Meminta maaf", "Menyalahkan orang lain", "Diam saja"],
            correctAnswer: "Meminta maaf",
            explanation: "Meminta maaf saat salah adalah tanda kerendahan hati dan menjaga tali persaudaraan.",
            hint: "Mengakui kesalahan."
          },
          {
            id: 60,
            question: "Bolehkan kita membicarakan keburukan teman di belakangnya (Ghibah)?",
            options: ["Boleh", "Tergantung", "Dilarang keras", "Boleh jika benar"],
            correctAnswer: "Dilarang keras",
            explanation: "Ghibah atau membicarakan keburukan orang lain adalah dosa besar dalam Islam.",
            hint: "Hukumnya haram."
          },
          {
            id: 61,
            question: "Apa sebutan untuk teman yang selalu jujur dan bisa dipercaya?",
            options: ["Khianat", "Munafik", "Amanah", "Kadzab"],
            correctAnswer: "Amanah",
            explanation: "Amanah adalah sifat orang yang jujur dan dapat memegang kepercayaan.",
            hint: "Dapat dipercaya."
          },
          {
            id: 62,
            question: "Bagaimana sikap kita jika teman memberikan hadiah?",
            options: ["Menolak", "Menerima & berterima kasih", "Meminta yang lebih bagus", "Melemparnya"],
            correctAnswer: "Menerima & berterima kasih",
            explanation: "Menerima hadiah dan berterima kasih adalah adab yang baik dalam berteman.",
            hint: "Menghargai pemberian."
          },
          {
            id: 63,
            question: "Bolehkan kita memanggil teman dengan julukan yang buruk?",
            options: ["Boleh untuk bercanda", "Dilarang", "Boleh jika dia tidak marah", "Boleh jika dia nakal"],
            correctAnswer: "Dilarang",
            explanation: "Islam melarang memanggil orang lain dengan julukan atau gelar yang buruk.",
            hint: "Tidak boleh menghina."
          }
        ]
      },
      {
        id: 3,
        title: 'Adab kepada Guru',
        description: 'Mempelajari cara menghormati dan memuliakan guru sebagai pewaris ilmu.',
        difficulty: 'Mudah',
        icon: 'BookOpen',
        keyTakeaways: [
          "Guru adalah orang tua kita di sekolah.",
          "Mendengarkan penjelasan guru dengan tenang.",
          "Mendoakan kebaikan untuk guru.",
          "Adab lebih utama daripada ilmu."
        ],
        questions: [
          {
            id: 219,
            question: "Bagaimana sikap yang benar saat guru sedang menjelaskan pelajaran?",
            options: ["Mengobrol dengan teman", "Mendengarkan dengan seksama dan tenang", "Bermain HP", "Tidur di kelas"],
            correctAnswer: "Mendengarkan dengan seksama dan tenang",
            explanation: "Menyimak penjelasan guru adalah bentuk penghormatan dan syarat agar ilmu mudah diserap.",
            hint: "Fokus pada apa yang disampaikan."
          },
          {
            id: 220,
            question: "Apa yang harus kita lakukan jika ingin bertanya kepada guru saat di kelas?",
            options: ["Berteriak langsung", "Mengangkat tangan dengan sopan", "Melempar kertas", "Menunggu guru keluar"],
            correctAnswer: "Mengangkat tangan dengan sopan",
            explanation: "Meminta izin sebelum bertanya menunjukkan adab yang baik dalam menuntut ilmu.",
            hint: "Gunakan isyarat tangan yang santun."
          },
          {
            id: 221,
            question: "Mengapa kita harus mendoakan guru-guru kita?",
            options: ["Agar nilai kita bagus", "Sebagai bentuk terima kasih atas ilmu yang diberikan", "Agar guru tidak marah", "Hanya karena disuruh"],
            correctAnswer: "Sebagai bentuk terima kasih atas ilmu yang diberikan",
            explanation: "Guru telah berjasa membimbing kita, maka mendoakan mereka adalah bentuk balas budi yang mulia.",
            hint: "Ilmu adalah hadiah yang tak ternilai."
          }
        ]
      },
      {
        id: 4,
        title: 'Adab Makan & Minum',
        description: 'Mengenal tuntunan Rasulullah ﷺ dalam hal makan dan minum agar berkah.',
        difficulty: 'Mudah',
        icon: 'Droplets',
        keyTakeaways: [
          "Membaca Basmalah sebelum makan.",
          "Menggunakan tangan kanan.",
          "Makan sambil duduk.",
          "Tidak mencela makanan."
        ],
        questions: [
          {
            id: 222,
            question: "Tangan manakah yang digunakan untuk makan dan minum sesuai sunnah?",
            options: ["Tangan kiri", "Tangan kanan", "Kedua tangan", "Bebas"],
            correctAnswer: "Tangan kanan",
            explanation: "Rasulullah ﷺ memerintahkan umatnya makan dengan tangan kanan karena setan makan dengan tangan kiri.",
            hint: "Tangan yang digunakan untuk hal-hal baik."
          },
          {
            id: 223,
            question: "Apa yang harus kita lakukan jika makanan yang disajikan tidak kita sukai?",
            options: ["Mencelanya", "Membuangnya", "Meninggalkannya tanpa mencela", "Memaksa makan sambil marah"],
            correctAnswer: "Meninggalkannya tanpa mencela",
            explanation: "Rasulullah ﷺ tidak pernah mencela makanan; jika suka beliau makan, jika tidak beliau tinggalkan.",
            hint: "Menghargai rezeki Allah."
          },
          {
            id: 224,
            question: "Bagaimana posisi tubuh yang paling dianjurkan saat minum?",
            options: ["Sambil berdiri", "Sambil berlari", "Sambil duduk", "Sambil berbaring"],
            correctAnswer: "Sambil duduk",
            explanation: "Minum sambil duduk lebih sehat dan sesuai dengan adab yang diajarkan Nabi.",
            hint: "Posisi yang tenang."
          }
        ]
      },
      {
        id: 5,
        title: 'Adab Tidur & Bangun',
        description: 'Mempelajari kebiasaan baik sebelum tidur dan setelah bangun sesuai sunnah.',
        difficulty: 'Mudah',
        icon: 'Clock',
        keyTakeaways: [
          "Berwudhu sebelum tidur.",
          "Membaca doa dan ayat kursi.",
          "Posisi miring ke kanan.",
          "Bersyukur saat bangun tidur."
        ],
        questions: [
          {
            id: 225,
            question: "Posisi tidur manakah yang paling dianjurkan dalam Islam?",
            options: ["Tengkurap", "Terlentang", "Miring ke kanan", "Miring ke kiri"],
            correctAnswer: "Miring ke kanan",
            explanation: "Tidur miring ke kanan adalah posisi tidur Rasulullah ﷺ yang juga bermanfaat bagi kesehatan jantung.",
            hint: "Menghadap ke arah lambung kanan."
          },
          {
            id: 226,
            question: "Apa yang sebaiknya kita lakukan segera setelah bangun tidur?",
            options: ["Langsung bermain gadget", "Membaca doa bangun tidur dan bersyukur", "Mandi air dingin", "Makan berat"],
            correctAnswer: "Membaca doa bangun tidur dan bersyukur",
            explanation: "Membaca doa bangun tidur adalah bentuk syukur karena Allah telah menghidupkan kita kembali.",
            hint: "Mengingat Allah di awal hari."
          },
          {
            id: 227,
            question: "Tidur dengan posisi tengkurap hukumnya adalah...",
            options: ["Sangat dianjurkan", "Boleh-boleh saja", "Dibenci oleh Allah (Makruh/Dilarang)", "Wajib"],
            correctAnswer: "Dibenci oleh Allah (Makruh/Dilarang)",
            explanation: "Nabi memberitahu bahwa posisi tengkurap adalah posisi tidurnya penghuni neraka dan dibenci Allah.",
            hint: "Posisi perut di bawah."
          }
        ]
      },
      {
        id: 6,
        title: 'Akhlak Lingkungan',
        description: 'Mempelajari tanggung jawab Muslim dalam menjaga alam dan hewan.',
        difficulty: 'Mudah',
        icon: 'Map',
        keyTakeaways: [
          "Manusia adalah khalifah di bumi.",
          "Dilarang merusak tanaman tanpa alasan.",
          "Berbuat baik kepada hewan.",
          "Menjaga kebersihan adalah bagian dari iman."
        ],
        questions: [
          {
            id: 228,
            question: "Apa hukum membuang sampah sembarangan di tempat umum?",
            options: ["Boleh jika tidak ada tong sampah", "Dilarang karena mengganggu orang lain dan merusak alam", "Sunnah", "Mubah"],
            correctAnswer: "Dilarang karena mengganggu orang lain dan merusak alam",
            explanation: "Menjaga kebersihan dan tidak mengganggu jalan adalah bagian dari cabang keimanan.",
            hint: "Kebersihan sebagian dari iman."
          },
          {
            id: 229,
            question: "Bagaimana sikap kita terhadap hewan yang sedang kelaparan?",
            options: ["Mengusirnya", "Memberinya makan dan minum", "Menakut-nakutinya", "Membiarkannya saja"],
            correctAnswer: "Memberinya makan dan minum",
            explanation: "Berbuat baik kepada setiap makhluk bernyawa akan mendapatkan pahala dari Allah.",
            hint: "Kasih sayang kepada sesama makhluk."
          },
          {
            id: 230,
            question: "Menanam pohon dalam Islam bisa bernilai sedekah jika...",
            options: ["Pohonnya berbuah lebat", "Buah atau oksigennya dimanfaatkan makhluk hidup", "Pohonnya sangat mahal", "Ditanam di depan rumah"],
            correctAnswer: "Buah atau oksigennya dimanfaatkan makhluk hidup",
            explanation: "Setiap tanaman yang dimakan burung, manusia, atau hewan akan menjadi sedekah bagi penanamnya.",
            hint: "Manfaat bagi orang lain/makhluk lain."
          }
        ]
      }
    ]
  },
  {
    id: 'Muamalah',
    title: 'Fiqih Muamalah',
    description: 'Aturan Islam dalam bertransaksi, berbisnis, dan berinteraksi sosial secara adil dan berkah.',
    levels: [
      {
        id: 1,
        title: 'Dasar Jual Beli',
        description: 'Mengenal rukun dan syarat sah dalam perdagangan Islam.',
        difficulty: 'Mudah',
        icon: 'BookOpen',
        keyTakeaways: [
          "Jual beli harus didasari keridhaan kedua belah pihak.",
          "Rukun jual beli meliputi penjual, pembeli, barang, harga, dan ijab qabul.",
          "Dilarang menjual barang yang tidak dimiliki atau tidak jelas."
        ],
        questions: [
          {
            id: 1,
            question: "Apa syarat utama dalam transaksi jual beli menurut Islam?",
            options: ["Saling ridha", "Mendapat untung besar", "Dilakukan di pasar", "Ada saksi"],
            correctAnswer: "Saling ridha",
            explanation: "Sebagaimana dalam Al-Qur'an, jual beli harus didasari rasa suka sama suka (antaradin minkum).",
            hint: "Berhubungan dengan kerelaan hati."
          },
          {
            id: 2,
            question: "Manakah yang termasuk rukun jual beli?",
            options: ["Iklan", "Diskon", "Ijab Qabul", "Garansi"],
            correctAnswer: "Ijab Qabul",
            explanation: "Ijab Qabul adalah pernyataan serah terima antara penjual dan pembeli.",
            hint: "Pernyataan kesepakatan."
          }
        ]
      },
      {
        id: 2,
        title: 'Larangan Transaksi',
        description: 'Memahami hal-hal yang diharamkan dalam transaksi seperti Riba.',
        difficulty: 'Sedang',
        icon: 'ShieldCheck',
        keyTakeaways: [
          "Riba adalah tambahan yang diharamkan dalam pinjam-meminjam.",
          "Gharar adalah ketidakpastian yang merugikan salah satu pihak.",
          "Maysir adalah segala bentuk perjudian."
        ],
        questions: [
          {
            id: 3,
            question: "Apa yang dimaksud dengan Riba?",
            options: ["Keuntungan dagang", "Tambahan pada pokok hutang", "Zakat harta", "Hadiah"],
            correctAnswer: "Tambahan pada pokok hutang",
            explanation: "Riba adalah tambahan yang disyaratkan dalam transaksi hutang piutang atau pertukaran barang ribawi tertentu.",
            hint: "Bunga yang memberatkan."
          },
          {
            id: 4,
            question: "Apa itu Gharar dalam muamalah?",
            options: ["Kejujuran", "Ketidakpastian/Penipuan", "Keadilan", "Kerjasama"],
            correctAnswer: "Ketidakpastian/Penipuan",
            explanation: "Gharar adalah transaksi yang mengandung unsur ketidakjelasan atau spekulasi yang merugikan.",
            hint: "Sesuatu yang tidak jelas."
          }
        ]
      },
      {
        id: 3,
        title: 'Hutang Piutang',
        description: 'Mempelajari adab dan aturan dalam meminjam dan memberi pinjaman.',
        difficulty: 'Sedang',
        icon: 'Users',
        keyTakeaways: [
          "Hutang wajib dilunasi.",
          "Dianjurkan mencatat transaksi hutang.",
          "Memberi tangguh kepada yang kesulitan berpahala besar.",
          "Niatkan membayar saat meminjam."
        ],
        questions: [
          {
            id: 231,
            question: "Apa hukum asal mencatat transaksi hutang piutang dalam Islam?",
            options: ["Haram", "Makruh", "Sangat dianjurkan (Perintah dalam QS. Al-Baqarah: 282)", "Dilarang"],
            correctAnswer: "Sangat dianjurkan (Perintah dalam QS. Al-Baqarah: 282)",
            explanation: "Mencatat hutang bertujuan untuk menghindari perselisihan dan lupa di masa depan.",
            hint: "Terdapat dalam ayat terpanjang di Al-Qur'an."
          },
          {
            id: 232,
            question: "Bagaimana sikap yang baik bagi pemberi pinjaman jika peminjam benar-benar kesulitan?",
            options: ["Menagih dengan paksa", "Memberi tambahan waktu atau menyedekahkannya", "Melaporkan ke polisi", "Menyita seluruh hartanya"],
            correctAnswer: "Memberi tambahan waktu atau menyedekahkannya",
            explanation: "Memberi kelonggaran kepada orang yang kesulitan membayar hutang adalah amalan yang sangat dicintai Allah.",
            hint: "Sifat pemurah dan penyabar."
          },
          {
            id: 233,
            question: "Apa bahaya bagi orang yang sengaja tidak mau membayar hutang padahal mampu?",
            options: ["Tidak ada bahaya", "Dosanya tidak diampuni meski mati syahid", "Hanya urusan dunia", "Hanya perlu minta maaf"],
            correctAnswer: "Dosanya tidak diampuni meski mati syahid",
            explanation: "Hutang adalah urusan antar manusia yang harus diselesaikan; bahkan syuhada pun tertahan karena hutang.",
            hint: "Beban yang dibawa sampai akhirat."
          }
        ]
      },
      {
        id: 4,
        title: 'Kerjasama Bisnis',
        description: 'Mengenal konsep Syirkah dan Mudharabah dalam bagi hasil usaha.',
        difficulty: 'Sulit',
        icon: 'Users',
        keyTakeaways: [
          "Syirkah adalah kerjasama modal dan kerja.",
          "Mudharabah adalah kerjasama pemilik modal dan pengelola.",
          "Pembagian keuntungan harus disepakati di awal.",
          "Kerugian ditanggung sesuai porsi modal."
        ],
        questions: [
          {
            id: 234,
            question: "Kerjasama bisnis di mana satu pihak memberi modal dan pihak lain mengelola disebut...",
            options: ["Murabahah", "Mudharabah", "Wadiah", "Rahn"],
            correctAnswer: "Mudharabah",
            explanation: "Mudharabah adalah akad bagi hasil di mana pemilik modal (shahibul mal) mempercayakan modalnya kepada pengelola (mudharib).",
            hint: "Akad kepercayaan bagi hasil."
          },
          {
            id: 235,
            question: "Dalam kerjasama Syirkah, bagaimana pembagian keuntungan ditentukan?",
            options: ["Sesuai keinginan pengelola", "Sesuai kesepakatan di awal akad", "Dibagi rata tanpa melihat modal", "Tergantung siapa yang paling rajin"],
            correctAnswer: "Sesuai kesepakatan di awal akad",
            explanation: "Nisbah bagi hasil harus jelas dan disepakati oleh semua pihak saat memulai kerjasama.",
            hint: "Prinsip kejelasan dan keridhaan."
          },
          {
            id: 236,
            question: "Apa syarat utama agar kerjasama bisnis berkah menurut hadits qudsi?",
            options: ["Modalnya sangat besar", "Kantornya mewah", "Saling jujur dan tidak berkhianat", "Punya banyak karyawan"],
            correctAnswer: "Saling jujur dan tidak berkhianat",
            explanation: "Allah menjadi pihak ketiga yang memberkahi dua orang yang bekerjasama selama mereka tidak saling mengkhianati.",
            hint: "Integritas dalam berpartner."
          }
        ]
      },
      {
        id: 5,
        title: 'Sewa Menyewa (Ijarah)',
        description: 'Memahami aturan Islam dalam menyewa jasa atau barang.',
        difficulty: 'Sedang',
        icon: 'Clock',
        keyTakeaways: [
          "Manfaat barang harus jelas.",
          "Harga sewa harus disepakati.",
          "Waktu sewa harus ditentukan.",
          "Upah pekerja harus dibayar tepat waktu."
        ],
        questions: [
          {
            id: 237,
            question: "Kapan sebaiknya upah seorang pekerja dibayarkan menurut tuntunan Nabi?",
            options: ["Setelah satu bulan", "Sebelum keringatnya kering (segera setelah selesai)", "Saat dia meminta", "Tergantung mood majikan"],
            correctAnswer: "Sebelum keringatnya kering (segera setelah selesai)",
            explanation: "Menyegerakan pembayaran upah adalah bentuk keadilan dan penghargaan terhadap tenaga pekerja.",
            hint: "Segera setelah tugas selesai."
          },
          {
            id: 238,
            question: "Apa yang dimaksud dengan akad Ijarah?",
            options: ["Jual beli barang", "Sewa menyewa manfaat barang atau jasa", "Pinjam meminjam uang", "Titipan barang"],
            correctAnswer: "Sewa menyewa manfaat barang atau jasa",
            explanation: "Ijarah adalah transaksi atas manfaat suatu barang atau jasa dengan imbalan tertentu.",
            hint: "Mengambil manfaat dengan membayar."
          },
          {
            id: 239,
            question: "Bolehkah menyewakan barang yang haram (misal: gedung untuk tempat maksiat)?",
            options: ["Boleh saja", "Tergantung harganya", "Haram/Dilarang", "Boleh jika terpaksa"],
            correctAnswer: "Haram/Dilarang",
            explanation: "Setiap transaksi yang membantu perbuatan dosa atau maksiat hukumnya dilarang dalam Islam.",
            hint: "Membantu dalam keburukan."
          }
        ]
      },
      {
        id: 6,
        title: 'Etika Bisnis Muslim',
        description: 'Menerapkan sifat-sifat mulia dalam berdagang dan berkarir.',
        difficulty: 'Sedang',
        icon: 'ShieldCheck',
        keyTakeaways: [
          "Jujur dalam timbangan dan takaran.",
          "Menjelaskan cacat barang jika ada.",
          "Tidak melakukan penimbunan (Ikhtikar).",
          "Pedagang yang jujur bersama para Nabi di surga."
        ],
        questions: [
          {
            id: 240,
            question: "Apa hukum menyembunyikan cacat barang saat menjualnya?",
            options: ["Boleh agar laku", "Makruh", "Haram dan termasuk penipuan", "Mubah"],
            correctAnswer: "Haram dan termasuk penipuan",
            explanation: "Penjual wajib menjelaskan kondisi barang apa adanya agar tidak ada pihak yang dirugikan.",
            hint: "Kejujuran adalah kunci berkah."
          },
          {
            id: 241,
            question: "Apa yang dimaksud dengan 'Ikhtikar' yang dilarang dalam Islam?",
            options: ["Memberi diskon", "Menimbun barang agar harga naik", "Menjual barang murah", "Mempromosikan barang"],
            correctAnswer: "Menimbun barang agar harga naik",
            explanation: "Ikhtikar adalah menimbun barang kebutuhan pokok saat langka untuk mencari keuntungan pribadi yang zalim.",
            hint: "Menahan stok barang."
          },
          {
            id: 242,
            question: "Siapakah teladan terbaik dalam berdagang yang dijuluki Al-Amin?",
            options: ["Abu Bakar RA", "Umar bin Khattab RA", "Nabi Muhammad ﷺ", "Utsman bin Affan RA"],
            correctAnswer: "Nabi Muhammad ﷺ",
            explanation: "Nabi Muhammad ﷺ adalah pedagang yang sangat jujur dan terpercaya sebelum beliau diangkat menjadi Rasul.",
            hint: "Nabi terakhir kita."
          }
        ]
      }
    ]
  }
];

export const ACHIEVEMENTS = [
  {
    id: 'first_step',
    title: 'Langkah Pertama',
    description: 'Selesaikan level pertama kamu.',
    icon: 'Trophy'
  },
  {
    id: 'perfect_score',
    title: 'Sempurna!',
    description: 'Dapatkan skor 100% di satu level.',
    icon: 'Star'
  },
  {
    id: 'streak_3',
    title: 'Pejuang Istiqomah',
    description: 'Main selama 3 hari berturut-turut.',
    icon: 'Flame'
  },
  {
    id: 'category_sejarah',
    title: 'Sejarawan Muda',
    description: 'Selesaikan semua level di kategori Sejarah.',
    icon: 'History'
  },
  {
    id: 'category_aqidah',
    title: 'Penjaga Aqidah',
    description: 'Selesaikan semua level di kategori Aqidah.',
    icon: 'ShieldCheck'
  },
  {
    id: 'category_fiqih',
    title: 'Ahli Fiqih',
    description: 'Selesaikan semua level di kategori Fiqih.',
    icon: 'BookOpen'
  },
  {
    id: 'category_muamalah',
    title: 'Mitra Amanah',
    description: 'Selesaikan semua level di kategori Muamalah.',
    icon: 'Users'
  },
  {
    id: 'category_akhlak',
    title: 'Budi Pekerti Luhur',
    description: 'Selesaikan semua level di kategori Akhlak.',
    icon: 'Heart'
  },
  {
    id: 'knowledge_seeker',
    title: 'Pencari Ilmu',
    description: 'Jawab total 50 pertanyaan dengan benar.',
    icon: 'Lightbulb'
  }
];
