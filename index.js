/**
 * Agani ID Formatter
 * Indonesian formatting utilities for common data types
 * @version 1.0.0
 */

/**
 * Format number to Indonesian Rupiah currency
 * @param {number|string} amount - Amount to format
 * @param {boolean} withPrefix - Include "Rp" prefix (default: true)
 * @returns {string} Formatted rupiah string
 * @example formatRupiah(15000) // "Rp 15.000"
 * @example formatRupiah(1500000) // "Rp 1.500.000"
 */
function formatRupiah(amount, withPrefix = true) {
  const numAmount = typeof amount === 'string' ? parseFloat(amount.replace(/[^0-9,-]/g, '')) : amount;
  
  if (isNaN(numAmount)) return withPrefix ? 'Rp 0' : '0';
  
  const formatted = Math.abs(numAmount)
    .toFixed(0)
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  
  const prefix = withPrefix ? 'Rp ' : '';
  const sign = numAmount < 0 ? '-' : '';
  
  return `${sign}${prefix}${formatted}`;
}

/**
 * Format Indonesian phone number to international format
 * @param {string} phone - Phone number to format
 * @param {boolean} withPlus - Include "+" prefix (default: true)
 * @returns {string} Formatted phone number
 * @example formatPhone("08123456789") // "+628123456789"
 * @example formatPhone("628123456789") // "+628123456789"
 */
function formatPhone(phone, withPlus = true) {
  let cleaned = phone.replace(/[^0-9]/g, '');
  
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.substring(1);
  } else if (!cleaned.startsWith('62')) {
    cleaned = '62' + cleaned;
  }
  
  return withPlus ? `+${cleaned}` : cleaned;
}

/**
 * Validate Indonesian NIK (16 digits)
 * @param {string} nik - NIK to validate
 * @returns {boolean} True if valid
 * @example validateNIK("3201012801990001") // true
 */
function validateNIK(nik) {
  if (typeof nik !== 'string') return false;
  
  const cleaned = nik.replace(/[^0-9]/g, '');
  if (cleaned.length !== 16) return false;
  
  const provinceCode = cleaned.substring(0, 2);
  const birthDate = cleaned.substring(6, 8);
  const birthMonth = cleaned.substring(8, 10);
  const birthYear = cleaned.substring(10, 12);
  
  const province = parseInt(provinceCode);
  let date = parseInt(birthDate);
  const month = parseInt(birthMonth);
  
  if (province < 11 || province > 92) return false;
  
  // For females, date is added by 40
  if (date > 40) date -= 40;
  
  if (date < 1 || date > 31) return false;
  if (month < 1 || month > 12) return false;
  
  return true;
}

/**
 * Validate Indonesian NPWP (15 digits)
 * @param {string} npwp - NPWP to validate
 * @returns {boolean} True if valid
 * @example validateNPWP("01.234.567.8-901.000") // true
 * @example validateNPWP("012345678901000") // true
 */
function validateNPWP(npwp) {
  if (typeof npwp !== 'string') return false;
  
  const cleaned = npwp.replace(/[^0-9]/g, '');
  if (cleaned.length !== 15 && cleaned.length !== 16) return false;
  
  return /^[0-9]{15,16}$/.test(cleaned);
}

/**
 * Format NPWP with proper formatting
 * @param {string} npwp - NPWP to format
 * @returns {string} Formatted NPWP
 * @example formatNPWP("012345678901000") // "01.234.567.8-901.000"
 */
function formatNPWP(npwp) {
  const cleaned = npwp.replace(/[^0-9]/g, '');
  
  if (cleaned.length < 15) return npwp;
  
  return `${cleaned.substring(0, 2)}.${cleaned.substring(2, 5)}.${cleaned.substring(5, 8)}.${cleaned.substring(8, 9)}-${cleaned.substring(9, 12)}.${cleaned.substring(12, 15)}`;
}

/**
 * Format date to Indonesian format
 * @param {Date|string} date - Date to format
 * @param {boolean} withDay - Include day name (default: false)
 * @returns {string} Formatted date
 * @example formatDate(new Date("2024-01-15")) // "15 Januari 2024"
 * @example formatDate(new Date("2024-01-15"), true) // "Senin, 15 Januari 2024"
 */
function formatDate(date, withDay = false) {
  const d = date instanceof Date ? date : new Date(date);
  
  if (isNaN(d.getTime())) return '';
  
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  
  const dayName = days[d.getDay()];
  const day = d.getDate();
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  
  return withDay ? `${dayName}, ${day} ${month} ${year}` : `${day} ${month} ${year}`;
}

/**
 * Format NIK with proper spacing for readability
 * @param {string} nik - NIK to format
 * @returns {string} Formatted NIK
 * @example formatNIK("3201012801990001") // "3201 0128 0199 0001"
 */
function formatNIK(nik) {
  const cleaned = nik.replace(/[^0-9]/g, '');
  
  if (cleaned.length !== 16) return nik;
  
  return `${cleaned.substring(0, 4)} ${cleaned.substring(4, 8)} ${cleaned.substring(8, 12)} ${cleaned.substring(12, 16)}`;
}

/**
 * Parse rupiah string to number
 * @param {string} rupiah - Rupiah string to parse
 * @returns {number} Parsed number
 * @example parseRupiah("Rp 15.000") // 15000
 * @example parseRupiah("Rp 1.500.000") // 1500000
 */
function parseRupiah(rupiah) {
  if (typeof rupiah === 'number') return rupiah;
  
  const cleaned = rupiah.replace(/[^0-9,-]/g, '').replace(',', '.');
  return parseFloat(cleaned) || 0;
}

/**
 * Validate Indonesian postal code (5 digits)
 * @param {string} postalCode - Postal code to validate
 * @returns {boolean} True if valid
 * @example validatePostalCode("12345") // true
 */
function validatePostalCode(postalCode) {
  if (typeof postalCode !== 'string') return false;
  
  const cleaned = postalCode.replace(/[^0-9]/g, '');
  return cleaned.length === 5 && /^[0-9]{5}$/.test(cleaned);
}

/**
 * Format Indonesian bank account number
 * @param {string} accountNumber - Account number to format
 * @returns {string} Formatted account number
 * @example formatBankAccount("1234567890") // "1234-5678-90"
 */
function formatBankAccount(accountNumber) {
  const cleaned = accountNumber.replace(/[^0-9]/g, '');
  
  if (cleaned.length <= 4) return cleaned;
  if (cleaned.length <= 8) return `${cleaned.substring(0, 4)}-${cleaned.substring(4)}`;
  
  return `${cleaned.substring(0, 4)}-${cleaned.substring(4, 8)}-${cleaned.substring(8)}`;
}

// Export all functions
module.exports = {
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
};