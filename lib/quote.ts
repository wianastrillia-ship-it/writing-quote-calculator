export type QuoteInput = {
  words: number;
  ratePerThousand: number;
  rush: boolean;
  rushPercent: number;
  revisionsRequested: number;
  freeRevisions: number;
  extraRevisionPercent: number;
};

export type QuoteResult = {
  basePrice: number;
  rushFee: number;
  extraRevisions: number;
  extraRevisionFee: number;
  total: number;
  effectivePerWord: number;
};

export const DEFAULT_QUOTE_INPUT: QuoteInput = {
  words: 5000,
  ratePerThousand: 50000,
  rush: false,
  rushPercent: 30,
  revisionsRequested: 2,
  freeRevisions: 2,
  extraRevisionPercent: 10,
};

function nonNegative(value: number): number {
  return Number.isNaN(value) || value < 0 ? 0 : value;
}

export function calculateQuote(input: QuoteInput): QuoteResult {
  const words = nonNegative(input.words);
  const ratePerThousand = nonNegative(input.ratePerThousand);
  const rushPercent = nonNegative(input.rushPercent);
  const revisionsRequested = nonNegative(input.revisionsRequested);
  const freeRevisions = nonNegative(input.freeRevisions);
  const extraRevisionPercent = nonNegative(input.extraRevisionPercent);

  const rawBasePrice = (words / 1000) * ratePerThousand;
  const basePrice = Math.round(rawBasePrice);
  const rushFee = Math.round(
    input.rush ? (rawBasePrice * rushPercent) / 100 : 0,
  );
  const extraRevisions = Math.max(0, revisionsRequested - freeRevisions);
  const extraRevisionFee = Math.round(
    (extraRevisions * rawBasePrice * extraRevisionPercent) / 100,
  );
  const total = basePrice + rushFee + extraRevisionFee;

  return {
    basePrice,
    rushFee,
    extraRevisions,
    extraRevisionFee,
    total,
    effectivePerWord: words > 0 ? total / words : 0,
  };
}