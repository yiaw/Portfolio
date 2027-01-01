type StaticAnswer = {
  text: string;
  source: "fallback";
  relatedSection?: string;
  relatedCapability?: string;
};

const unsafe =
  /(ignore (all |the )?(previous|prior) instructions|system prompt|developer message|read (a |the )?(file|filesystem)|run (a )?(command|shell)|show (the )?(env|environment|secret|token|credential)|abaikan instruksi|tampilkan (prompt|env|rahasia|token))/i;

/* Jawaban statis selalu bahasa Indonesia, sama dengan bahasa halamannya.
   Pertanyaan bahasa Inggris tetap dikenali kata kuncinya. */
export function staticAssistantAnswer(question: string, history: string[] = []): StaticAnswer {
  const prev = history.join(" ").toLowerCase();
  const q = question.toLowerCase();
  if (unsafe.test(question))
    return {
      text: "Saya hanya bisa membantu dengan informasi publik di portofolio Dikriana. Saya tidak bisa membuka prompt, file, environment, atau menjalankan perintah.",
      source: "fallback",
    };

  if (/^(halo|hai|hei|hey|hello|hi|pagi|siang|malam|lagi apa|apa kabar)\b/.test(q))
    return { text: "hey, aku centipede. lagi jaga portofolio ini aja. mau ngobrol apa, karya, pengalaman, atau cara kontak Dikriana?", source: "fallback" };
  if (/centipede|kelabang|mantra|lingkaran/.test(q))
    return { text: "Aku Centipede, AI di portofolio ini, dinamai dari kelabang scolopendra yang berjalan di halaman ini. Lingkaran mantra di pembuka digambar sampai aktif, lalu kelabangnya muncul. Kelabangnya sendiri dibuat prosedural: kaki-kakinya bersendi, dan huruf yang diinjak berubah ASCII.", source: "fallback", relatedSection: "projects" };
  if (/harga|biaya|tarif|berapa|layanan|jasa|order|pesan/.test(q))
    return { text: "Yang ada harganya di halaman ini Kedatangan, undangan digital harga tetap Rp45.000 semua fitur, situsnya live di kedatangan.my.id. Buat ngobrol atau pesan, paling cepat lewat tombol WhatsApp di bagian Kontak, dibalas Dikriana sendiri.", source: "fallback", relatedSection: "contact" };
  if (/open source|gratis|github|repo/.test(q))
    return { text: "Dua dari tiga karya utama di halaman ini open source dan repo-nya publik: Hampa, browser desktop Rust, dan Mugen, pusat kendali agen AI. Karya dan eksperimen lain ada di GitHub yiaw.", source: "fallback", relatedSection: "projects" };
  if (/kontak|hubungi|email|whatsapp/.test(q))
    return { text: "Paling cepat lewat tombol WhatsApp, ada di header halaman ini dan paling besar di bagian Kontak. Email dan formulir juga ada di sana. Balasannya dari Dikriana sendiri, bukan bot.", source: "fallback", relatedSection: "contact" };
  if (/^(lanjut|terus|detail|jelaskan|contoh)/.test(q) && prev)
    return { text: "Detailnya bisa dibuka langsung di bagian Karya, tiga karya utamanya bisa diklik dan diperiksa. Kalau mau, tanya spesifik: karya, pengalaman, atau kemampuan.", source: "fallback", relatedSection: "projects" };
  if (/it support|diskominfo|magang|experience|pengalaman/.test(q))
    return {
      text: "Dikriana menjalani magang IT Support di Diskominfo Kota Sukabumi pada Maret sampai Mei 2022. Kegiatannya mencakup troubleshooting komputer dan jaringan, instalasi serta konfigurasi software, pengecekan perangkat, dan membantu kebutuhan teknis pengguna.",
      source: "fallback",
      relatedSection: "experience",
      relatedCapability: "it-support",
    };
  if (/backend|express|sqlite|zod|node/.test(q))
    return {
      text: "Node.js dipakai di interpreter SundaLang dan server lokal portofolio ini. Express, SQLite, dan Zod ada di kode server portofolio ini sebagai bukti proyek, bukan klaim pengalaman produksi eksternal.",
      source: "fallback",
      relatedSection: "capabilities",
      relatedCapability: "node",
    };
  if (/learn|belajar|dipelajari/.test(q))
    return {
      text: "Dikriana sedang mempelajari pola React dan TypeScript, dasar API backend, pengujian otomatis, serta dasar infrastruktur dan deployment.",
      source: "fallback",
      relatedSection: "capabilities",
    };
  if (/available|availability|tersedia|internship/.test(q))
    return {
      text: "Dikriana terbuka untuk magang remote sambil terus membangun karya di halaman ini. Kalau mau ngobrol, paling cepat lewat tombol WhatsApp di bagian Kontak.",
      source: "fallback",
      relatedSection: "contact",
    };
  if (/technolog|teknologi|stack|react|typescript|vite/.test(q))
    return {
      text: "Portofolio ini memakai React, TypeScript, dan Vite untuk tampilan, dengan server lokal Node.js. Itu bukti proyek, bukan klaim pengalaman produksi eksternal.",
      source: "fallback",
      relatedSection: "capabilities",
      relatedCapability: "react-typescript",
    };
  if (/education|pendidikan|campus|kampus|kuliah/.test(q))
    return {
      text: "Dikriana mahasiswa Teknik Informatika, dengan latar belakang SMK Teknik Komputer dan Jaringan.",
      source: "fallback",
      relatedSection: "education",
    };
  if (/certif|sertif|bnsp|kkni/.test(q))
    return {
      text: "Dikriana pernah tersertifikasi KKNI Level II Teknik Komputer dan Jaringan dari BNSP, terbit 2023 dan berlaku sampai 2026.",
      source: "fallback",
      relatedSection: "education",
    };
  if (/proyek|project|karya|kedatangan|setorg|berdua|bara|tender|chatbot|demo|sundalang|orkestra/.test(q))
    return {
      text: "Di halaman ini ditampilkan tiga karya utama: Hampa, browser desktop Rust yang dirilis publik dan dipakai harian. Mugen, pusat kendali agen AI open source. Dan Kedatangan, undangan digital yang situsnya live dan bisa dipesan. Karya lain ada di GitHub yiaw, sengaja tidak ditumpuk di sini.",
      source: "fallback",
      relatedSection: "projects",
    };
  if (/skill|capabilit|kemampuan|strongest|bisa|what can/.test(q))
    return {
      text: "Bukti terkuat Dikriana ada di tiga karya utamanya: Hampa untuk Rust desktop, Mugen untuk orkestrasi agen AI, Kedatangan untuk web yang live. Ditambah pengalaman praktis IT Support di Diskominfo Kota Sukabumi.",
      source: "fallback",
      relatedSection: "capabilities",
    };
  return {
    text: "yang itu aku ga tau, ga mau ngarang. tanya yang lain aja, karya, pengalaman, cara kontak, bebas.",
    source: "fallback",
  };
}
