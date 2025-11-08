/**
 * Simple test file for Agani ID Formatter
 * Run: node test.js
 */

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
} = require('./index.js');

console.log('🧪 Testing Agani ID Formatter\n');

// Test formatRupiah
console.log('📊 Format Rupiah:');
console.log(formatRupiah(15000)); // Rp 15.000
console.log(formatRupiah(1500000)); // Rp 1.500.000
console.log(formatRupiah(15000, false)); // 15.000
console.log(formatRupiah(-50000)); // -Rp 50.000
console.log('');

// Test parseRupiah
console.log('💰 Parse Rupiah:');
console.log(parseRupiah("Rp 15.000")); // 15000
console.log(parseRupiah("Rp 1.500.000")); // 1500000
console.log('');

// Test formatPhone
console.log('📱 Format Phone:');
console.log(formatPhone("08123456789")); // +628123456789
console.log(formatPhone("8123456789")); // +628123456789
console.log(formatPhone("628123456789")); // +628123456789
console.log(formatPhone("08123456789", false)); // 628123456789
console.log('');

// Test validateNIK
console.log('🆔 Validate NIK:');
console.log(validateNIK("3201012801990001")); // true
console.log(validateNIK("3201012841990001")); // true (female, date + 40)
console.log(validateNIK("1234567890123456")); // false
console.log(validateNIK("320101")); // false
console.log('');

// Test formatNIK
console.log('🆔 Format NIK:');
console.log(formatNIK("3201012801990001")); // 3201 0128 0199 0001
console.log('');

// Test validateNPWP
console.log('💼 Validate NPWP:');
console.log(validateNPWP("012345678901000")); // true
console.log(validateNPWP("01.234.567.8-901.000")); // true
console.log(validateNPWP("12345")); // false
console.log('');

// Test formatNPWP
console.log('💼 Format NPWP:');
console.log(formatNPWP("012345678901000")); // 01.234.567.8-901.000
console.log('');

// Test formatDate
console.log('📅 Format Date:');
console.log(formatDate(new Date("2024-01-15"))); // 15 Januari 2024
console.log(formatDate(new Date("2024-01-15"), true)); // Senin, 15 Januari 2024
console.log(formatDate("2024-12-25")); // 25 Desember 2024
console.log('');

// Test validatePostalCode
console.log('📮 Validate Postal Code:');
console.log(validatePostalCode("12345")); // true
console.log(validatePostalCode("1234")); // false
console.log(validatePostalCode("ABCDE")); // false
console.log('');

// Test formatBankAccount
console.log('🏦 Format Bank Account:');
console.log(formatBankAccount("1234567890")); // 1234-5678-90
console.log(formatBankAccount("123456")); // 1234-56
console.log('');

console.log('✅ All tests completed!');