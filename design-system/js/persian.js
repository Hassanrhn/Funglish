// Persian localisation helpers. Use these for every number shown to the user.
// (The font also draws Latin digits as Persian via "ss02", but real Persian characters
//  are what screen readers, copy/paste and search see — so convert the text too.)

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** "Level 12 · 3/4" → "Level ۱۲ · ۳/۴". Also turns Arabic-Indic digits into Persian ones. */
export function toPersianDigits(input) {
  return String(input)
    .replace(/[0-9]/g, (d) => FA_DIGITS[d])
    .replace(/[٠-٩]/g, (d) => FA_DIGITS[AR_DIGITS.indexOf(d)]);
}

/** Persian/Arabic digits → Latin, for parsing user input (OTP codes, phone numbers). */
export function toLatinDigits(input) {
  return String(input)
    .replace(/[۰-۹]/g, (d) => FA_DIGITS.indexOf(d))
    .replace(/[٠-٩]/g, (d) => AR_DIGITS.indexOf(d));
}

const numberFormat = new Intl.NumberFormat('fa-IR');
/** 1499000 → "۱٬۴۹۹٬۰۰۰" (Persian digits + Persian thousands separator). */
export const formatNumber = (n) => numberFormat.format(n);

/** 124000 → "۱۲۴٬۰۰۰ تومان" */
export const formatToman = (n) => `${formatNumber(n)} تومان`;

/** 0.75 → "٪۷۵" */
export const formatPercent = (ratio) =>
  new Intl.NumberFormat('fa-IR', { style: 'percent', maximumFractionDigits: 0 }).format(ratio);

/** 119 → "۰۱:۵۹" (countdowns such as the OTP resend timer) */
export function formatTimer(totalSeconds) {
  const m = Math.floor(totalSeconds / 60), s = totalSeconds % 60;
  return toPersianDigits(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`);
}

/** Converts every text node under `root` (skips lang="en" learning content and inputs). */
export function localizeDigits(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement?.closest('[lang="en"], .ltr, script, style, input, textarea')
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (/[0-9٠-٩]/.test(n.nodeValue)) n.nodeValue = toPersianDigits(n.nodeValue);
  }
}
