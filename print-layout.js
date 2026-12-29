(function definePrinterLayout(root, factory) {
  const layout = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = layout;
  if (root) root.PrinterLayout = layout;
})(typeof globalThis !== 'undefined' ? globalThis : this, () => {
  const PAPER_WIDTHS = Object.freeze([360, 384, 416, 512, 576]);
  const WIDTH_PERCENTAGES = Object.freeze([25, 50, 75, 100]);

  function normalizePaperWidth(value) {
    const number = Number(value);
    return PAPER_WIDTHS.includes(number) ? number : 384;
  }

  function normalizeWidthPercent(value, fallback = 100) {
    const number = Number(value);
    return WIDTH_PERCENTAGES.includes(number) ? number : fallback;
  }

  function targetWidth(paperWidth, percent = 100) {
    return Math.max(96, Math.round(normalizePaperWidth(paperWidth) * normalizeWidthPercent(percent) / 100));
  }

  return { PAPER_WIDTHS, WIDTH_PERCENTAGES, normalizePaperWidth, normalizeWidthPercent, targetWidth };
});
