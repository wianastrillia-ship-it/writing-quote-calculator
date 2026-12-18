"use client";

import { useState } from "react";
import {
  calculateQuote,
  DEFAULT_QUOTE_INPUT,
  type QuoteInput,
} from "../lib/quote";

type QuoteFormState = {
  words: string;
  ratePerThousand: string;
  rush: boolean;
  rushPercent: string;
  revisionsRequested: string;
  freeRevisions: string;
  extraRevisionPercent: string;
};

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const perWordFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat("id-ID");

function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

function formatRate(value: number): string {
  return numberFormatter.format(value);
}

function parseNumber(value: string): number {
  return value.trim() === "" ? 0 : Number(value) || 0;
}

const inputClassName =
  "mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/15";

const labelClassName = "text-sm font-medium text-slate-800 dark:text-slate-200";

export default function Home() {
  const [values, setValues] = useState<QuoteFormState>({
    words: String(DEFAULT_QUOTE_INPUT.words),
    ratePerThousand: formatRate(DEFAULT_QUOTE_INPUT.ratePerThousand),
    rush: DEFAULT_QUOTE_INPUT.rush,
    rushPercent: String(DEFAULT_QUOTE_INPUT.rushPercent),
    revisionsRequested: String(DEFAULT_QUOTE_INPUT.revisionsRequested),
    freeRevisions: String(DEFAULT_QUOTE_INPUT.freeRevisions),
    extraRevisionPercent: String(DEFAULT_QUOTE_INPUT.extraRevisionPercent),
  });

  function updateNumber(
    field: Exclude<keyof QuoteFormState, "rush">,
    value: string,
  ) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  const quoteInput: QuoteInput = {
    words: parseNumber(values.words),
    ratePerThousand: parseNumber(values.ratePerThousand.replace(/\./g, "")),
    rush: values.rush,
    rushPercent: parseNumber(values.rushPercent),
    revisionsRequested: parseNumber(values.revisionsRequested),
    freeRevisions: parseNumber(values.freeRevisions),
    extraRevisionPercent: parseNumber(values.extraRevisionPercent),
  };
  const quote = calculateQuote(quoteInput);

  return (
    <main className="flex-1 bg-slate-50 px-4 py-10 text-slate-950 dark:bg-slate-950 dark:text-slate-50 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 max-w-2xl sm:mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
            Project pricing
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Writing Quote Calculator
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-400">
            Estimate a clear, fair quote for your next writing project.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-8">
          <section
            aria-labelledby="project-details-heading"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7"
          >
            <div className="mb-6">
              <h2
                id="project-details-heading"
                className="text-xl font-semibold tracking-tight"
              >
                Project details
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Adjust the details to update your quote instantly.
              </p>
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className={labelClassName}>Number of words</span>
                <input
                  className={inputClassName}
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  value={values.words}
                  onChange={(event) => updateNumber("words", event.target.value)}
                />
              </label>

              <label className="block">
                <span className={labelClassName}>
                  Rate per 1,000 words (Rp)
                </span>
                <input
                  className={inputClassName}
                  type="text"
                  inputMode="numeric"
                  value={values.ratePerThousand}
                  onChange={(event) => {
                    const digits = event.target.value.replace(/\D/g, "");
                    updateNumber(
                      "ratePerThousand",
                      digits === "" ? "" : formatRate(Number(digits)),
                    );
                  }}
                  aria-label="Rate per 1,000 words in rupiah"
                />
              </label>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950/60">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    className="size-4 accent-indigo-600"
                    type="checkbox"
                    checked={values.rush}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        rush: event.target.checked,
                      }))
                    }
                  />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Rush delivery
                  </span>
                </label>
                <label className="mt-4 block">
                  <span className={labelClassName}>Rush surcharge (%)</span>
                  <input
                    className={inputClassName}
                    type="number"
                    min="0"
                    step="any"
                    value={values.rushPercent}
                    onChange={(event) =>
                      updateNumber("rushPercent", event.target.value)
                    }
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className={labelClassName}>Revisions requested</span>
                  <input
                    className={inputClassName}
                    type="number"
                    min="0"
                    step="1"
                    value={values.revisionsRequested}
                    onChange={(event) =>
                      updateNumber("revisionsRequested", event.target.value)
                    }
                  />
                </label>
                <label className="block">
                  <span className={labelClassName}>Free revisions included</span>
                  <input
                    className={inputClassName}
                    type="number"
                    min="0"
                    step="1"
                    value={values.freeRevisions}
                    onChange={(event) =>
                      updateNumber("freeRevisions", event.target.value)
                    }
                  />
                </label>
              </div>

              <label className="block">
                <span className={labelClassName}>
                  Extra revision fee (% of base price)
                </span>
                <input
                  className={inputClassName}
                  type="number"
                  min="0"
                  step="any"
                  value={values.extraRevisionPercent}
                  onChange={(event) =>
                    updateNumber("extraRevisionPercent", event.target.value)
                  }
                />
              </label>
            </div>
          </section>

          <section
            aria-labelledby="quote-summary-heading"
            aria-live="polite"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7"
          >
            <div className="mb-6">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
                Your estimate
              </p>
              <h2
                id="quote-summary-heading"
                className="text-xl font-semibold tracking-tight"
              >
                Quote summary
              </h2>
            </div>

            <dl className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-slate-600 dark:text-slate-400">
                  Base price
                </dt>
                <dd className="text-right font-medium tabular-nums">
                  {formatCurrency(quote.basePrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-slate-600 dark:text-slate-400">
                  Rush fee
                </dt>
                <dd className="text-right font-medium tabular-nums">
                  {formatCurrency(quote.rushFee)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-sm text-slate-600 dark:text-slate-400">
                  Extra revisions
                </dt>
                <dd className="text-right font-medium tabular-nums">
                  {quote.extraRevisions}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-slate-600 dark:text-slate-400">
                  Extra revision fee
                </dt>
                <dd className="text-right font-medium tabular-nums">
                  {formatCurrency(quote.extraRevisionFee)}
                </dd>
              </div>
            </dl>

            <div className="my-6 border-t border-slate-200 dark:border-slate-700" />

            <div className="rounded-xl bg-indigo-50 p-5 dark:bg-indigo-950/50 sm:p-6">
              <p className="text-sm font-medium text-indigo-900 dark:text-indigo-200">
                Total quote
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-indigo-950 tabular-nums dark:text-white sm:text-4xl">
                {formatCurrency(quote.total)}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Effective price per word
              </p>
              <p className="text-right text-sm font-semibold tabular-nums">
                {perWordFormatter.format(quote.effectivePerWord)}
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
