// Persian localisation helpers. React Native can't switch on Peyda's "ss02" digit set on iOS,
// so every number shown to the user must be converted. <Text> does this automatically.
const FA = '۰۱۲۳۴۵۶۷۸۹';
const AR = '٠١٢٣٤٥٦٧٨٩';

/** "Level 12 — 3/4" → "Level ۱۲ — ۳/۴". Also turns Arabic-Indic digits into Persian ones. */
export const toPersianDigits = (input: string | number): string =>
  String(input).replace(/[0-9٠-٩]/g, (d) => FA[d <= '9' ? +d : AR.indexOf(d)]);

/** Persian/Arabic digits → Latin, for parsing what the user types (OTP codes, phone numbers). */
export const toLatinDigits = (input: string): string =>
  input.replace(/[۰-۹٠-٩]/g, (d) => String(FA.includes(d) ? FA.indexOf(d) : AR.indexOf(d)));

/** 1499000 → "۱٬۴۹۹٬۰۰۰". No Intl dependency, so it's identical on every engine. */
export const formatNumber = (n: number): string => {
  const [int, frac] = String(Math.abs(n)).split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
  return toPersianDigits(`${n < 0 ? '-' : ''}${grouped}${frac ? `٫${frac}` : ''}`);
};

/** 124000 → "۱۲۴٬۰۰۰ تومان" */
export const formatToman = (n: number): string => `${formatNumber(n)} تومان`;

/** 0.75 → "٪۷۵" */
export const formatPercent = (ratio: number): string => `٪${formatNumber(Math.round(ratio * 100))}`;

/** 119 → "۰۱:۵۹" */
export const formatTimer = (totalSeconds: number): string => {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return toPersianDigits(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`);
};

/** (3, 20) → "۳ / ۲۰" — the progress label format used across the app. */
export const formatFraction = (value: number, max: number): string => toPersianDigits(`${value} / ${max}`);
