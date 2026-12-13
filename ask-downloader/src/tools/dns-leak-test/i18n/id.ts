// DNS Leak Test, Indonesian.
import type { Strings } from './en';

export const id: Strings = {
  title: 'Tes Kebocoran DNS',
  subtitle: 'Lihat server DNS mana yang benar-benar dipakai perangkat Anda dan periksa apakah VPN Anda membocorkan permintaan DNS. Gratis, tanpa daftar.',

  start: 'Mulai tes',
  again: 'Tes lagi',
  running: 'Sedang menguji…',
  progress: 'Mengirim {n} dari {total} pencarian uji…',
  reading: 'Membaca hasil…',
  intro: 'Tes ini melakukan 50 pencarian nama acak dan menunjukkan server DNS mana yang memintanya. Butuh sekitar 10 detik.',

  errRateLimit: 'Terlalu banyak tes dalam waktu singkat. Tunggu satu menit lalu coba lagi.',
  errBusy: 'Tes sedang sibuk. Coba lagi dalam beberapa detik.',
  errFailed: 'Layanan tes tidak merespons. Coba lagi sebentar lagi.',
  errNetwork: 'Tidak dapat menghubungi server kami. Periksa koneksi internet Anda lalu coba lagi.',

  verdictSame: 'Tidak ada kebocoran DNS',
  verdictSameDesc: 'Semua permintaan DNS Anda lewat jaringan yang sama dengan koneksi internet Anda ({list}). Jika VPN aktif, DNS Anda tetap di dalamnya.',
  verdictOther: 'DNS Anda pergi ke jaringan lain',
  verdictOtherDesc: 'Permintaan DNS Anda dijawab oleh {list}, bukan jaringan alamat IP Anda. Jika VPN aktif, ini adalah kebocoran DNS. Tanpa VPN ini normal: itu server penyedia internet Anda atau layanan DNS publik.',
  verdictNone: 'Tidak ada server DNS yang ditemukan',
  verdictNoneDesc: 'Tidak ada pencarian uji yang sampai ke server tes. Mungkin ekstensi browser, pemblokir iklan, atau firewall memblokirnya. Silakan coba lagi.',

  ipTitle: 'Alamat IP publik Anda',
  dnsTitle: 'Server DNS yang menjawab',
  dnsCount: '{n} ditemukan',
  colIp: 'Alamat IP',
  colIsp: 'Jaringan (ISP)',
  colLocation: 'Lokasi',
  yourNetwork: 'Jaringan Anda',
  otherNetwork: 'Jaringan lain',
  poweredBy: 'DNS lookups powered by bash.ws',

  howTitle: 'Cara menguji kebocoran DNS pada VPN Anda',
  step1Title: 'Nyalakan VPN Anda',
  step1Desc: 'Sambungkan VPN seperti biasa. Anda juga bisa menjalankan tes sekali tanpa VPN untuk melihat server DNS penyedia internet Anda.',
  step2Title: 'Mulai tes',
  step2Desc: 'Browser Anda mencari 50 nama acak. Hanya server DNS Anda yang bisa melihatnya, sehingga tes tahu server mana yang benar-benar Anda pakai.',
  step3Title: 'Baca hasilnya',
  step3Desc: 'Jika saat VPN aktif server DNS milik penyedia internet Anda, DNS Anda bocor. Nyalakan perlindungan kebocoran DNS di VPN Anda lalu tes lagi.',
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq1Q: 'Apa itu kebocoran DNS?',
  faq1A: 'Setiap situs yang Anda buka diawali pencarian DNS yang mengubah namanya menjadi alamat. Dengan VPN, pencarian ini seharusnya lewat VPN. Kebocoran DNS terjadi saat pencarian itu justru pergi ke penyedia internet Anda, sehingga ia bisa melihat situs yang Anda kunjungi meski VPN aktif.',
  faq2Q: 'Bagaimana tes ini bekerja?',
  faq2A: 'Browser Anda meminta 50 nama acak yang tidak diminta orang lain. Server DNS perangkat Anda mencarinya di server tes, yang mencatat alamat mereka. Lalu kami menampilkan server tersebut beserta jaringan dan lokasinya.',
  faq3Q: 'Saya melihat Google, Cloudflare, atau perusahaan lain. Apakah itu kebocoran?',
  faq3A: 'Tidak dengan sendirinya. Banyak perangkat, router, dan VPN memakai layanan DNS publik. Disebut bocor jika VPN aktif dan servernya milik penyedia internet Anda sendiri, atau milik layanan DNS yang tidak dipilih VPN.',
  faq4Q: 'Bagaimana cara memperbaiki kebocoran DNS?',
  faq4A: 'Nyalakan "DNS leak protection" (atau "use VPN DNS") di aplikasi VPN, matikan "DNS aman" atau DNS khusus di browser jika DNS harus ditangani VPN, dan di Windows matikan "smart multi-homed name resolution". Lalu tes lagi.',
  faq5Q: 'Apakah tes ini pribadi?',
  faq5A: 'Tidak ada yang disimpan di server kami. Pencarian uji pergi ke layanan tes gratis bash.ws, yang melihat alamat IP dan server DNS Anda untuk menyusun hasil. Untuk melindungi layanan, setiap pengunjung dapat memulai 5 tes per menit.',

  moreTools: 'Alat gratis lainnya',
};
