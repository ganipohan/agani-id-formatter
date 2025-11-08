# 🇮🇩 Agani ID Formatter

Package JavaScript ringan untuk memformat dan validasi data khas Indonesia seperti Rupiah, Nomor Telepon, NIK, NPWP, dan lainnya.

[![npm version](https://img.shields.io/npm/v/agani-id-formatter.svg)](https://www.npmjs.com/package/agani-id-formatter)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 📦 Instalasi
npm install agani-id-formatter

atau dengan yarn:

yarn add agani-id-formatter


## 🚀 Penggunaan

### Import Package

const {
  formatRupiah,
  formatPhone,
  validateNIK,
  validateNPWP,
  formatNPWP,
  formatDate,
  formatNIK,
  parseRupiah,
  validatePostalCode,
  formatBankAccount
} = require('agani-id-formatter');


### Format Rupiah

formatRupiah(15000);
// "Rp 15.000"

formatRupiah(1500000);
// "Rp 1.500.000"

formatRupiah(15000, false);
// "15.000" (tanpa prefix Rp)

formatRupiah(-50000);
// "-Rp 50.000"


### Parse Rupiah

parseRupiah("Rp 15.000");
// 15000

parseRupiah("Rp 1.500.000");
// 1500000


### Format Nomor Telepon

formatPhone("08123456789");
// "+628123456789"

formatPhone("8123456789");
// "+628123456789"

formatPhone("628123456789");
// "+628123456789"

formatPhone("08123456789", false);
// "628123456789" (tanpa +)


### Validasi NIK

validateNIK("3201012801990001");
// true

validateNIK("1234567890123456");
// false

validateNIK("320101"); 
// false (kurang dari 16 digit)


### Format NIK

formatNIK("3201012801990001");
// "3201 0128 0199 0001"


### Validasi NPWP

validateNPWP("012345678901000");
// true

validateNPWP("01.234.567.8-901.000");
// true (akan dibersihkan otomatis)

validateNPWP("12345");
// false


### Format NPWP

formatNPWP("012345678901000");
// "01.234.567.8-901.000"


### Format Tanggal Indonesia

formatDate(new Date("2024-01-15"));
// "15 Januari 2024"

formatDate(new Date("2024-01-15"), true);
// "Senin, 15 Januari 2024"

formatDate("2024-12-25");
// "25 Desember 2024"


### Validasi Kode Pos

validatePostalCode("12345");
// true

validatePostalCode("1234");
// false

validatePostalCode("ABCDE");
// false


### Format Nomor Rekening

formatBankAccount("1234567890");
// "1234-5678-90"

formatBankAccount("123456");
// "1234-56"


## 📚 API Reference

### `formatRupiah(amount, withPrefix)`
Format angka menjadi format Rupiah Indonesia.
- **amount** `{number|string}` - Jumlah yang akan diformat
- **withPrefix** `{boolean}` - Tampilkan prefix "Rp" (default: true)
- **Returns** `{string}` - String Rupiah yang sudah diformat

### `parseRupiah(rupiah)`
Parse string Rupiah menjadi angka.
- **rupiah** `{string}` - String Rupiah yang akan di-parse
- **Returns** `{number}` - Angka hasil parsing

### `formatPhone(phone, withPlus)`
Format nomor telepon Indonesia ke format internasional.
- **phone** `{string}` - Nomor telepon yang akan diformat
- **withPlus** `{boolean}` - Tampilkan prefix "+" (default: true)
- **Returns** `{string}` - Nomor telepon yang sudah diformat

### `validateNIK(nik)`
Validasi NIK Indonesia (16 digit).
- **nik** `{string}` - NIK yang akan divalidasi
- **Returns** `{boolean}` - True jika valid

### `formatNIK(nik)`
Format NIK dengan spasi untuk keterbacaan.
- **nik** `{string}` - NIK yang akan diformat
- **Returns** `{string}` - NIK yang sudah diformat

### `validateNPWP(npwp)`
Validasi NPWP Indonesia (15 digit).
- **npwp** `{string}` - NPWP yang akan divalidasi
- **Returns** `{boolean}` - True jika valid

### `formatNPWP(npwp)`
Format NPWP dengan format standar.
- **npwp** `{string}` - NPWP yang akan diformat
- **Returns** `{string}` - NPWP yang sudah diformat

### `formatDate(date, withDay)`
Format tanggal ke format Indonesia.
- **date** `{Date|string}` - Tanggal yang akan diformat
- **withDay** `{boolean}` - Tampilkan nama hari (default: false)
- **Returns** `{string}` - Tanggal yang sudah diformat

### `validatePostalCode(postalCode)`
Validasi kode pos Indonesia (5 digit).
- **postalCode** `{string}` - Kode pos yang akan divalidasi
- **Returns** `{boolean}` - True jika valid

### `formatBankAccount(accountNumber)`
Format nomor rekening bank dengan separator.
- **accountNumber** `{string}` - Nomor rekening yang akan diformat
- **Returns** `{string}` - Nomor rekening yang sudah diformat

## 🎯 Use Cases

Package ini sangat berguna untuk:
- Aplikasi e-commerce Indonesia
- Sistem pembayaran online
- Form pendaftaran dan validasi data
- Dashboard admin dan reporting
- Aplikasi fintech
- Sistem HRD dan payroll
- Website pemerintahan
- Dan banyak lagi!

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan buat issue atau pull request di repository GitHub.

1. Fork repository
2. Buat branch fitur (`git checkout -b fitur-baru`)
3. Commit perubahan (`git commit -am 'Tambah fitur baru'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Buat Pull Request

## 📝 License

MIT License - lihat file [LICENSE](LICENSE) untuk detail lengkap.

## 🙏 Credits

Dibuat dengan ❤️ untuk komunitas developer Indonesia.

## 👨‍💻 Author

**Abdul Gani Pohan**

- 📧 Email: ganipohan28@gmail.com
- 🐙 GitHub: [@ganipohan](https://github.com/ganipohan) 

## 📞 Dukungan

Butuh bantuan? Berikut cara mendapatkan dukungan:

- 📖 **Dokumentasi:** [Baca dokumentasi lengkap di repository](https://github.com/ganipohan/agani-id-formatter#readme)
- 🐛 **Lapor Bug:** [Buat issue baru di GitHub jika menemukan masalah](https://github.com/ganipohan/agani-id-formatter/issues) 
- 📧 **Email:** ganipohan28@gmail.com

## ⭐ Star History

Jika project ini bermanfaat, kamu bisa memberikan ⭐ di GitHub untuk membantu pengembangan.

## 🎉 Dukung Project Ini

Jika kamu menyukai project ini:

- ⭐ Beri bintang untuk repository di GitHub
- 🐦 Bagikan di media sosial
- 📝 Tulis blog atau review tentang penggunaannya
- 💰 [Buy me a coffee](https://ko-fi.com/aganipohan)

---

**Selamat menggunakan Agani ID Formatter! 🚀**