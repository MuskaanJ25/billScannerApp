const DATE_PATTERNS = [
  /\b(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})\b/,
  /\b(\d{4}[/-]\d{1,2}[/-]\d{1,2})\b/,
];

function normalizeAmount(value) {
  const cleaned = value.replace(/,/g, '');
  const numeric = Number.parseFloat(cleaned);
  if (Number.isNaN(numeric)) return null;
  return Math.round(numeric * 100) / 100;
}

function parseTotalFromLine(line) {
  const totalMatch = line.match(
    /(total|amount due|grand total|balance due|amount)\D{0,20}(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/i
  );
  if (!totalMatch) return null;
  return normalizeAmount(totalMatch[2]);
}

function parseBestAmount(text) {
  const allMatches = text.match(/\d{1,4}(?:,\d{3})*(?:\.\d{2})/g) ?? [];
  const values = allMatches.map(normalizeAmount).filter(Boolean);
  if (!values.length) return null;
  return Math.max(...values);
}

function parseDate(text) {
  for (const pattern of DATE_PATTERNS) {
    const found = text.match(pattern);
    if (found?.[1]) return found[1];
  }
  return '';
}

function guessCompanyName(lines) {
  const candidate = lines.find((line) => /[A-Za-z]{3,}/.test(line) && line.length > 3);
  return candidate || 'Unknown Merchant';
}

export function extractBillDetails(rawText) {
  const lines = rawText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const companyName = guessCompanyName(lines);
  const totalFromKeyword = lines.map(parseTotalFromLine).find((value) => value !== null) ?? null;
  const totalCost = totalFromKeyword ?? parseBestAmount(rawText);
  const billDate = parseDate(rawText);

  return {
    companyName,
    totalCost,
    billDate,
    rawText,
  };
}
