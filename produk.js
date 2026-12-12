/* kredit-ms: Template oleh MS. */
/* =========================================================
   PENGATURAN TOKO & DATA PRODUK — cukup ubah berkas ini.
   ========================================================= */
window.TOKO = {
  nama: (window.TEMA && TEMA.nama) || 'Toko Aren Coffee', // nama toko diambil dari tema.js
  slogan: 'Membuat hari-hari mu bersemangat',
  // Nomor WhatsApp format internasional tanpa + dan tanpa spasi (62 = Indonesia)
  wa: '6281297722245',
  mataUang: 'Rp',
  // Ongkir murah (Rupiah). "Ambil di toko" = 0.
  ongkir: [
    { kota: 'Ambil di toko', biaya: 0 },
    { kota: 'Bekasi', biaya: 20000 },
    { kota: 'Kota lain (cek ongkir via chat)', biaya: 0, tanya: true }
  ],
  gratisOngkirMin: 300000, // belanja >= angka ini gratis ongkir (0 = nonaktif)
  // OPSIONAL: ambil produk dari Google Sheet (File → Bagikan → Publikasikan ke web → CSV).
  // Kolom: id,nama,kategori,harga,hargaCoret,deskripsi,varian,gambar,stok,label
  // varian: "Ukuran:S,M,L;Warna:Hitam,Putih"   gambar: url1|url2 (kosongkan = gambar ilustrasi)
  sheetCSV: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRjzzSPb2wRIFcva6O1yfWrFbRCdKZ12vgUNW5Vd2cafGd2UcmVIDD3WMGM39mK_64phyMaSDfMm9Dv/pub?gid=223613854&single=true&output=csv',
  // LOGO & FOTO — ganti cukup timpa berkas di img/ atau ubah path di sini.
  logo: 'img/logo.svg',              // tampil di header; kosongkan '' = inisial nama toko
  fotoKosong: 'img/foto-produk.svg'  // dipakai bila produk tanpa gambar / foto gagal dimuat
};

/* Gambar: isi dengan URL foto (mis. "img/kaos-1.jpg") ATAU objek ilustrasi
   { bentuk: 'kaos'|'tote'|'mug'|'topi'|'botol'|'buku'|'lilin'|'tas'|'tatakan', warna: '#hex', aksen: '#hex' }. */
window.PRODUK = [
  { "img/kopi.jpg"}, ];
